import { executionCacheKey, createExecutionCache } from "@/lib/execute-cache";
import { createExecutionQueue } from "@/lib/execution-queue";
import { getProblemById } from "@/lib/catalog/service";
import {
  runTestsInDocker,
  type RunnerLanguage,
  type RunnerResult,
  type RunnerTest
} from "@/lib/runner";
import {
  createTokenBucketLimiter,
  getClientFingerprint,
  type RateLimitStatus
} from "@/lib/rate-limit";

export const runtime = "nodejs";

type ExecuteMode = "run" | "submit";

type ExecuteRequestBody = {
  language?: RunnerLanguage;
  code?: string;
  tests?: Array<{
    input?: string;
    expected?: string;
    label?: string;
    hidden?: boolean;
  }>;
  mode?: ExecuteMode;
  problemId?: string;
  lessonId?: string;
  checkpointId?: string;
};

type ExecutableTest = RunnerTest & {
  hidden?: boolean;
};

type ExecuteResult = RunnerResult & {
  label: string;
  expected?: string;
  passed?: boolean;
  hidden?: boolean;
  diagnostic: string;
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

const executionQueue = createExecutionQueue(readPositiveInt("RUNNER_MAX_CONCURRENT", 2));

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

function parseMode(value: string | undefined): ExecuteMode {
  return value === "submit" ? "submit" : "run";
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

function normalizeTests(
  tests: ExecuteRequestBody["tests"],
  requireExpected: boolean
): { status: number; error?: string; tests?: ExecutableTest[] } {
  if (!Array.isArray(tests) || tests.length === 0) {
    return {
      status: 400,
      error: "At least one test case is required."
    };
  }

  if (tests.length > MAX_TESTS) {
    return {
      status: 400,
      error: `Too many test cases. Max ${MAX_TESTS}.`
    };
  }

  const normalized: ExecutableTest[] = [];

  for (let index = 0; index < tests.length; index += 1) {
    const test = tests[index];
    const input = typeof test.input === "string" ? test.input : "";
    const expected =
      typeof test.expected === "string" && test.expected.length > 0
        ? test.expected
        : undefined;
    const label =
      typeof test.label === "string" && test.label.trim().length > 0
        ? test.label.slice(0, 60)
        : `Test ${index + 1}`;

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

    if (requireExpected && !expected) {
      return {
        status: 400,
        error: `Test ${index + 1} expected output is required for submit mode.`
      };
    }

    normalized.push({
      input,
      expected,
      label,
      hidden: test.hidden === true
    });
  }

  return {
    status: 200,
    tests: normalized
  };
}

function deriveDiagnostic(result: RunnerResult, expected: string | undefined, passed: boolean | undefined) {
  if (result.timedOut || /timed out|timeout|SIGTERM/i.test(result.stderr)) {
    return "Time limit exceeded. Try improving complexity or reducing expensive operations.";
  }

  if (result.exitCode !== 0) {
    if (/syntax|compile|javac|g\+\+/i.test(result.stderr)) {
      return "Compilation or syntax error. Check language syntax and entrypoint.";
    }
    return "Runtime error during execution. Inspect stderr for stack traces or crashes.";
  }

  if (expected !== undefined && passed === false) {
    return "Wrong answer on this test. Compare formatting, edge cases, and off-by-one logic.";
  }

  return "Execution successful.";
}

function enrichResults(results: RunnerResult[], tests: ExecutableTest[], mode: ExecuteMode) {
  return results.map((result, index) => {
    const test = tests[index];
    const expected = test?.expected;
    const passed = expected !== undefined ? normalizeOutput(result.stdout) === normalizeOutput(expected) : undefined;
    const hideExpected = mode === "submit" && Boolean(test?.hidden);

    return {
      ...result,
      label: test?.label || `Test ${index + 1}`,
      hidden: Boolean(test?.hidden),
      expected: hideExpected ? undefined : expected,
      passed,
      diagnostic: deriveDiagnostic(result, expected, passed)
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

  const mode = parseMode(rawBody.mode);

  if (!rawBody.language || !VALID_LANGUAGES.includes(rawBody.language)) {
    return Response.json(
      { error: "Unsupported language." },
      {
        status: 400,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }

  if (typeof rawBody.code !== "string" || rawBody.code.trim().length === 0) {
    return Response.json(
      { error: "Code is required." },
      {
        status: 400,
        headers: baseHeaders(rateLimit, "BYPASS")
      }
    );
  }

  if (byteLength(rawBody.code) > MAX_CODE_BYTES) {
    return Response.json(
      {
        error: `Code is too large. Max ${MAX_CODE_BYTES} bytes.`
      },
      {
        status: 413,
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

  let problem = null;
  if (rawBody.problemId) {
    problem = await getProblemById(rawBody.problemId);
    if (!problem) {
      return Response.json(
        { error: "Problem not found for problemId." },
        {
          status: 404,
          headers: baseHeaders(rateLimit, "BYPASS")
        }
      );
    }
  }

  let tests: ExecutableTest[] = [];

  if (mode === "submit") {
    if (!rawBody.problemId || !problem) {
      return Response.json(
        { error: "Submit mode requires a valid problemId." },
        {
          status: 400,
          headers: baseHeaders(rateLimit, "BYPASS")
        }
      );
    }

    const fallbackHidden = problem.visibleTests.map((test, index) => ({
      label: test.label || `Hidden ${index + 1}`,
      input: test.input,
      expected: test.expected,
      hidden: true
    }));

    const resolvedHidden = (problem.hiddenTests.length > 0 ? problem.hiddenTests : fallbackHidden).map((test) => ({
      label: test.label,
      input: test.input,
      expected: test.expected,
      hidden: true
    }));

    const normalized = normalizeTests(resolvedHidden, true);
    if (normalized.status !== 200 || !normalized.tests) {
      return Response.json(
        { error: normalized.error || "Invalid hidden tests." },
        {
          status: normalized.status,
          headers: baseHeaders(rateLimit, "BYPASS")
        }
      );
    }

    tests = normalized.tests;
  } else {
    if (Array.isArray(rawBody.tests) && rawBody.tests.length > 0) {
      const normalized = normalizeTests(rawBody.tests, false);
      if (normalized.status !== 200 || !normalized.tests) {
        return Response.json(
          { error: normalized.error || "Invalid tests." },
          {
            status: normalized.status,
            headers: baseHeaders(rateLimit, "BYPASS")
          }
        );
      }
      tests = normalized.tests;
    } else if (problem && problem.visibleTests.length > 0) {
      const normalized = normalizeTests(problem.visibleTests, false);
      if (normalized.status !== 200 || !normalized.tests) {
        return Response.json(
          { error: normalized.error || "Problem tests are invalid." },
          {
            status: normalized.status,
            headers: baseHeaders(rateLimit, "BYPASS")
          }
        );
      }
      tests = normalized.tests;
    } else {
      return Response.json(
        { error: "Run mode requires tests or a problem with visible tests." },
        {
          status: 400,
          headers: baseHeaders(rateLimit, "BYPASS")
        }
      );
    }
  }

  const cacheKey = `${executionCacheKey({
    language: rawBody.language,
    code: rawBody.code,
    tests: tests as RunnerTest[]
  })}:${mode}:${rawBody.problemId || "none"}`;

  const cached = resultCache.get<ExecuteResult[]>(cacheKey);
  if (cached) {
    return Response.json(
      {
        results: cached,
        meta: {
          mode,
          problemId: rawBody.problemId || null,
          lessonId: rawBody.lessonId || null,
          checkpointId: rawBody.checkpointId || null,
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
      return runTestsInDocker({
        language: rawBody.language as RunnerLanguage,
        code: rawBody.code as string,
        tests
      });
    });

    const queueMs = Date.now() - enqueuedAt;
    const enriched = enrichResults(results, tests, mode);
    resultCache.set(cacheKey, enriched);

    return Response.json(
      {
        results: enriched,
        meta: {
          mode,
          problemId: rawBody.problemId || null,
          lessonId: rawBody.lessonId || null,
          checkpointId: rawBody.checkpointId || null,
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
