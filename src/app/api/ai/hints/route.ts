import { getAiCache, setAiCache } from "@/lib/ai/cache";
import { clampText, detectPromptInjectionRisk, safeHash, sanitizeUserText } from "@/lib/ai/safety";
import { getProblemById } from "@/lib/catalog/service";

const MAX_CODE_BYTES = Number(process.env.AI_MAX_CODE_BYTES || "120000");

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function buildHints(input: {
  title?: string;
  language: string;
  code: string;
  output: string;
  promptInjectionDetected: boolean;
}) {
  if (input.promptInjectionDetected) {
    return [
      {
        title: "Safety mode enabled",
        detail:
          "Potential prompt-injection style text detected. Focus on problem constraints, expected output format, and your own code logic."
      }
    ];
  }

  const hints: Array<{ title: string; detail: string }> = [];

  if (/syntax|compile|javac|g\+\+|indentation/i.test(input.output)) {
    hints.push({
      title: "Fix compile or syntax errors first",
      detail: `Your ${input.language} output indicates compile/syntax issues. Resolve those before validating algorithm correctness.`
    });
  }

  if (/time limit|timeout/i.test(input.output)) {
    hints.push({
      title: "Reduce time complexity",
      detail: "Current approach may be too slow. Consider two pointers, prefix structures, hashing, or pruning." 
    });
  }

  if (/wrong|mismatch|expected/i.test(input.output)) {
    hints.push({
      title: "Validate edge cases",
      detail: "Re-check empty input, single-element cases, duplicates, ordering, and off-by-one boundaries."
    });
  }

  hints.push({
    title: "Checkpoint reasoning",
    detail: "Write down invariant(s) for each loop or recursion step, then verify each state transition against sample input."
  });

  if (input.title) {
    hints.push({
      title: "Problem-specific focus",
      detail: `For ${input.title}, ensure your output format is exact and avoid extra spaces/newlines.`
    });
  }

  return hints.slice(0, 4);
}

export async function POST(request: Request) {
  let body: {
    problemId?: string;
    language?: string;
    code?: string;
    attemptOutput?: string;
    teacherContext?: string;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const language = asString(body.language) || "Python";
  const code = asString(body.code);
  const attemptOutput = asString(body.attemptOutput);
  const teacherContext = asString(body.teacherContext);

  if (!code.trim()) {
    return Response.json({ error: "code is required" }, { status: 400 });
  }

  if (Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES) {
    return Response.json({ error: `code exceeds ${MAX_CODE_BYTES} bytes` }, { status: 413 });
  }

  const safeCode = sanitizeUserText(code);
  const safeOutput = sanitizeUserText(attemptOutput);
  const safeContext = sanitizeUserText(teacherContext);

  const clampedCode = clampText(safeCode);
  const clampedOutput = clampText(safeOutput);
  const clampedContext = clampText(safeContext);

  const promptInjectionDetected = detectPromptInjectionRisk(
    `${clampedCode.value}\n${clampedOutput.value}\n${clampedContext.value}`
  );

  const cacheKey = safeHash({
    problemId: body.problemId || "",
    language,
    code: clampedCode.value,
    output: clampedOutput.value,
    context: clampedContext.value,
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

  const problem = body.problemId ? await getProblemById(body.problemId) : null;
  const hints = buildHints({
    title: problem?.title,
    language,
    code: clampedCode.value,
    output: clampedOutput.value,
    promptInjectionDetected
  });

  const response = {
    requiresTeacherReview: true,
    source: "heuristic",
    hints,
    safety: {
      promptInjectionDetected,
      truncated: clampedCode.truncated || clampedOutput.truncated || clampedContext.truncated
    }
  };

  setAiCache(cacheKey, response);

  return Response.json(response, {
    headers: {
      "x-ai-cache": "MISS"
    }
  });
}
