import { executionCacheKey, createExecutionCache } from "@/lib/execute-cache";
import { createExecutionQueue } from "@/lib/execution-queue";
import {
  runTestsInDocker,
  type RunnerLanguage,
  type RunnerResult,
  type RunnerTest
} from "@/lib/runner";
import { createTokenBucketLimiter, getClientFingerprint, type RateLimitStatus } from "@/lib/rate-limit";

export const runtime = "nodejs";

type ExecuteRequestBody = {
  language?: RunnerLanguage;
  code?: string;
  tests?: Array<{ input?: string; expected?: string; label?: string }>;
};

type ExecuteResult = RunnerResult & {
  expected?: string;
  passed?: boolean;
};

type CacheStatus = "HIT" | "MISS" | "BYPASS";

const VALID_LANGUAGES: RunnerLanguage[] = ["Python", "Java", "C++"];

const readPositiveInt = (name: string, fallback: number) => {
  const raw = Number(process.env[name] || "");
  if (!Number.isFinite(raw) || raw <= 0) {
    return fallback;
  }
  return Math.floor(raw);
};

const MAX_JSON_BYTES = readPositiveInt("RUNNER_MAX_JSON_BYTES", 250_000);
const MAX_CODE_BYTES = readPositiveInt("RUNNER_MAX_CODE_BYTES", 120_000);
const MAX_TESTS = readPositiveInt("RUNNER_MAX_TESTS", 8);
const MAX_INPUT_BYTES = readPositiveInt("RUNNER_MAX_INPUT_BYTES", 8_000);
const MAX_EXPECTED_BYTES = readPositiveInt("RUNNER_MAX_EXPECTED_BYTES", 4_000);

const limiter = createTokenBucketLimiter({
  capacity: readPositiveInt("RUNNER_RATE_LIMIT_CAPACITY", 25),
  windowMs: readPositiveInt("RUNNER_RATE_LIMIT_WINDOW_MS", 60_000),
  maxEntries: readPositiveInt("RUNNER_RATE_LIMIT_ENTRIES", 4_000)
});

const executionQueue = createExecutionQueue(
  readPositiveInt("RUNNER_MAX_CONCURRENT", 2)
);

const resultCache = createExecutionCache({
  ttlMs: readPositiveInt("RUNNER_CACHE_TTL_MS", 120_000),
  maxEntries: readPositiveInt("RUNNER_CACHE_MAX_ENTRIES", 500)
});

function normalizeOutput(value: string) {
  return value.trim().replace(/\r\n/g, "\n");
}

function byteLength(value: string) {
  return Buffer.byteLength(value, "utf8");
}

function baseHeaders(rateLimit: RateLimitStatus, cacheStatus: CacheStatus, queueMs = 0) {
  const headers = new Headers({
    "Cache-Control": "no-store, max-age=0",
    "x-ratelimit-limit": String(rateLimit.limit),
    "x-ratelimit-remaining": String(rateLimit.remaining),
    "x-ratelimit-reset": String(rateLimit.resetSec),
    "x-runner-cache": cacheStatus,
    "x-runner-queue-ms": String(queueMs)
  });

  if (!rateLimit.allowed && rateLimit.retryAfterSec > 0) {
    headers.set("retry-after", String(rateLimit.retryAfterSec));
  }

  return headers;
}

function validateBody(body: ExecuteRequestBody) {
  if (!body.language || !VALID_LANGUAGES.includes(body.language)) {
    return { status: 400, error: "Unsupported language." };
  }

  if (typeof body.code !== "string" || body.code.trim().length === 0) {
    return { status: 400, error: "Code is required." };
  }

  if (byteLength(body.code) > MAX_CODE_BYTES) {
    return {
      status: 413,
      error: `Code is too large. Max ${MAX_CODE_BYTES} bytes.`
    };
  }

  if (!Array.isArray(body.tests) || body.tests.length === 0) {
    return { status: 400, error: "At least one test case is required." };
  }

  if (body.tests.length > MAX_TESTS) {
    return {
      status: 400,
      error: `Too many test cases. Max ${MAX_TESTS}.`
    };
  }

  const tests: RunnerTest[] = [];
  for (let index = 0; index < body.tests.length; index += 1) {
    const test = body.tests[index];
    const input = typeof test.input === "string" ? test.input : "";
    const expected =
      typeof test.expected === "string" && test.expected.length > 0
        ? test.expected
        : undefined;
    const label =
      typeof test.label === "string" && test.label.trim().length > 0
        ? test.label.slice(0, 60)
        : undefined;

    if (input.length === 0) {
      return {
        status: 400,
        error: `Test ${index + 1} input is required.`
      };
    }

    if (byteLength(input) > MAX_INPUT_BYTES) {
      return {
        status: 413,
        error: `Test ${index + 1} input is too large. Max ${MAX_INPUT_BYTES} bytes.`
      };
    }

    if (expected && byteLength(expected) > MAX_EXPECTED_BYTES) {
      return {
        status: 413,
        error: `Test ${index + 1} expected output is too large. Max ${MAX_EXPECTED_BYTES} bytes.`
      };
    }

    tests.push({ input, expected, label });
  }

  return {
    status: 200,
    body: {
      language: body.language,
      code: body.code,
      tests
    }
  };
}

function enrichResults(results: RunnerResult[], tests: RunnerTest[]) {
  return results.map((result, index) => {
    const expected = tests[index]?.expected;
    const passed =
      expected !== undefined
        ? normalizeOutput(result.stdout) === normalizeOutput(expected)
        : undefined;

    return {
      ...result,
      expected,
      passed
    } satisfies ExecuteResult;
  });
}

export async function POST(request: Request) {
  const requestSize = Number(request.headers.get("content-length") || "0");
  const rateLimit = limiter.take(`execute:${getClientFingerprint(request)}`);

  if (!rateLimit.allowed) {
    return Response.json(
      {
        error: "Rate limit exceeded. Please retry shortly.",
        meta: {
          cacheStatus: "BYPASS",
          rateLimit
        }
      },
      {
        status: 429,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }

  if (requestSize > MAX_JSON_BYTES) {
    return Response.json(
      { error: `Request payload too large. Max ${MAX_JSON_BYTES} bytes.` },
      {
        status: 413,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }

  let rawBody: ExecuteRequestBody;
  try {
    rawBody = (await request.json()) as ExecuteRequestBody;
  } catch {
    return Response.json(
      { error: "Invalid JSON body." },
      {
        status: 400,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }

  const validated = validateBody(rawBody);
  if (validated.status !== 200 || !validated.body) {
    return Response.json(
      { error: validated.error || "Invalid request." },
      {
        status: validated.status,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }

  if ((process.env.RUNNER_MODE || "docker") !== "docker") {
    return Response.json(
      { error: "Runner is disabled. Set RUNNER_MODE=docker." },
      {
        status: 503,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }

  const cacheKey = executionCacheKey(validated.body);
  const cached = resultCache.get<ExecuteResult[]>(cacheKey);
  if (cached) {
    return Response.json(
      {
        results: cached,
        meta: {
          cacheStatus: "HIT",
          rateLimit,
          queue: executionQueue.stats()
        }
      },
      {
        headers: baseHeaders(rateLimit, "HIT", 0)
      }
    );
  }

  const enqueuedAt = Date.now();

  try {
    const results = await executionQueue.run(async () => {
      return runTestsInDocker(validated.body);
    });

    const queueMs = Date.now() - enqueuedAt;
    const enriched = enrichResults(results, validated.body.tests);
    resultCache.set(cacheKey, enriched);

    return Response.json(
      {
        results: enriched,
        meta: {
          cacheStatus: "MISS",
          rateLimit,
          queueMs,
          queue: executionQueue.stats()
        }
      },
      {
        headers: baseHeaders(rateLimit, "MISS", queueMs)
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Runner error";
    return Response.json(
      { error: message },
      {
        status: 500,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }
}
