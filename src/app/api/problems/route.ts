import { forceSyncProblemCatalog, getProblemCatalogPage } from "@/lib/catalog/service";
import type { ProblemDifficulty, ProblemSource } from "@/lib/catalog/types";

function parsePositiveInt(raw: string | null, fallback: number) {
  const value = Number(raw || "");
  if (!Number.isFinite(value) || value <= 0) {
    return fallback;
  }
  return Math.floor(value);
}

function parseDifficulty(value: string | null): ProblemDifficulty | undefined {
  if (value === "Easy" || value === "Medium" || value === "Hard") {
    return value;
  }
  return undefined;
}

function parseSource(value: string | null): ProblemSource | undefined {
  if (
    value === "internal" ||
    value === "codeforces" ||
    value === "leetcode" ||
    value === "gfg" ||
    value === "codechef"
  ) {
    return value;
  }
  return undefined;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;

  const page = await getProblemCatalogPage({
    topic: searchParams.get("topic") || undefined,
    difficulty: parseDifficulty(searchParams.get("difficulty")),
    source: parseSource(searchParams.get("source")),
    search: searchParams.get("search") || undefined,
    cursor: searchParams.get("cursor") || undefined,
    limit: parsePositiveInt(searchParams.get("limit"), 24)
  });

  return Response.json(page, {
    headers: {
      "Cache-Control": "no-store, max-age=0"
    }
  });
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  const force = url.searchParams.get("force") === "1";
  if (!force) {
    return Response.json(
      {
        error: "Set ?force=1 to run an immediate catalog sync."
      },
      {
        status: 400
      }
    );
  }

  const result = await forceSyncProblemCatalog();
  return Response.json(result);
}
