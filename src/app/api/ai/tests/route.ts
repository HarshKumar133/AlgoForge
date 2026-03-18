import { getAiCache, setAiCache } from "@/lib/ai/cache";
import { clampText, detectPromptInjectionRisk, safeHash, sanitizeUserText } from "@/lib/ai/safety";
import { getProblemById } from "@/lib/catalog/service";

const MAX_TEXT_BYTES = Number(process.env.AI_MAX_TEXT_BYTES || "12000");

type GeneratedTest = {
  input: string;
  expected: string;
  reason: string;
  hidden: boolean;
};

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function generateFallbackTests(problemTitle: string): GeneratedTest[] {
  return [
    {
      input: "1\n0",
      expected: "0",
      reason: `${problemTitle}: minimal case with smallest input size.`,
      hidden: true
    },
    {
      input: "5\n1 1 1 1 1",
      expected: "5",
      reason: "Uniform values to validate repeated-element handling.",
      hidden: true
    },
    {
      input: "6\n9 1 8 2 7 3",
      expected: "",
      reason: "Mixed order values to test branch behavior and pointer/index movement.",
      hidden: true
    }
  ];
}

export async function POST(request: Request) {
  let body: {
    problemId?: string;
    title?: string;
    statement?: string;
    starterCode?: string;
    language?: string;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const localTitle = asString(body.title);
  const localStatement = asString(body.statement);
  const localCode = asString(body.starterCode);
  const language = asString(body.language) || "Python";

  const sanitizedTitle = sanitizeUserText(localTitle).slice(0, 120);
  const clampedStatement = clampText(sanitizeUserText(localStatement));
  const clampedCode = clampText(sanitizeUserText(localCode));

  if (Buffer.byteLength(clampedStatement.value, "utf8") > MAX_TEXT_BYTES) {
    return Response.json({ error: "statement is too large" }, { status: 413 });
  }

  const promptInjectionDetected = detectPromptInjectionRisk(
    `${sanitizedTitle}\n${clampedStatement.value}\n${clampedCode.value}`
  );

  const problem = body.problemId ? await getProblemById(body.problemId) : null;
  const title = problem?.title || sanitizedTitle || "DSA checkpoint";

  const cacheKey = safeHash({
    problemId: body.problemId || "",
    title,
    language,
    statement: clampedStatement.value,
    code: clampedCode.value,
    promptInjectionDetected
  });

  const cached = getAiCache<unknown>(cacheKey);
  if (cached) {
    return Response.json(cached, {
      headers: {
        "x-ai-cache": "HIT"
      }
    });
  }

  const tests = generateFallbackTests(title);

  const response = {
    requiresTeacherReview: true,
    source: "heuristic",
    tests,
    safety: {
      promptInjectionDetected,
      truncated: clampedStatement.truncated || clampedCode.truncated
    },
    notes: [
      `Generated for ${title} in ${language}.`,
      "Teacher should verify expected outputs before publishing."
    ]
  };

  setAiCache(cacheKey, response);

  return Response.json(response, {
    headers: {
      "x-ai-cache": "MISS"
    }
  });
}
