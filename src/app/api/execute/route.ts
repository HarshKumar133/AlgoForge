import { runTestsInDocker, type RunnerLanguage } from "@/lib/runner";

export const runtime = "nodejs";

const VALID_LANGUAGES: RunnerLanguage[] = ["Python", "Java", "C++"];

function normalizeOutput(value: string) {
  return value.trim().replace(/\r\n/g, "\n");
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    language?: RunnerLanguage;
    code?: string;
    tests?: Array<{ input: string; expected?: string; label?: string }>;
  };

  if (!body.language || !VALID_LANGUAGES.includes(body.language)) {
    return Response.json(
      { error: "Unsupported language." },
      { status: 400 }
    );
  }

  if (!body.code) {
    return Response.json({ error: "Code is required." }, { status: 400 });
  }

  if (!body.tests || body.tests.length === 0) {
    return Response.json(
      { error: "At least one test case is required." },
      { status: 400 }
    );
  }

  if ((process.env.RUNNER_MODE || "docker") !== "docker") {
    return Response.json(
      { error: "Runner is disabled. Set RUNNER_MODE=docker." },
      { status: 503 }
    );
  }

  try {
    const results = await runTestsInDocker({
      language: body.language,
      code: body.code,
      tests: body.tests
    });

    const enriched = results.map((result, index) => {
      const expected = body.tests?.[index]?.expected;
      const passed =
        expected !== undefined
          ? normalizeOutput(result.stdout) === normalizeOutput(expected)
          : undefined;

      return {
        ...result,
        expected,
        passed
      };
    });

    return Response.json({ results: enriched });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Runner error";
    return Response.json({ error: message }, { status: 500 });
  }
}
