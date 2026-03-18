import {
  defaultStarterCode,
  difficultyFromRating,
  makeCatalogId,
  pullWithLog,
  slugify,
  topicFromTags
} from "@/lib/catalog/normalize";
import type { ProblemCatalogItem, ProblemSourcePullResult } from "@/lib/catalog/types";

type CodeforcesProblem = {
  contestId?: number;
  problemsetName?: string;
  index: string;
  name: string;
  rating?: number;
  tags?: string[];
};

type CodeforcesProblemStat = {
  contestId?: number;
  index: string;
  solvedCount: number;
};

type CodeforcesResponse = {
  status: "OK" | "FAILED";
  comment?: string;
  result?: {
    problems: CodeforcesProblem[];
    problemStatistics: CodeforcesProblemStat[];
  };
};

let lastCodeforcesCallAt = 0;
const CODEFORCES_MIN_INTERVAL_MS = 2100;

async function wait(ms: number) {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function fetchWithBackoff(url: string, retries = 3): Promise<Response> {
  let attempt = 0;
  let delayMs = 400;

  while (attempt <= retries) {
    const now = Date.now();
    const waitFor = CODEFORCES_MIN_INTERVAL_MS - (now - lastCodeforcesCallAt);
    if (waitFor > 0) {
      await wait(waitFor);
    }

    lastCodeforcesCallAt = Date.now();

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "User-Agent": "AlgoForgeCatalogSync/1.0"
        },
        cache: "no-store"
      });

      if (response.status === 429 || response.status >= 500) {
        if (attempt === retries) {
          return response;
        }
        await wait(delayMs);
        attempt += 1;
        delayMs *= 2;
        continue;
      }

      return response;
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }
      await wait(delayMs);
      attempt += 1;
      delayMs *= 2;
    }
  }

  throw new Error("Codeforces fetch exhausted retries.");
}

function toCanonicalUrl(problem: CodeforcesProblem) {
  if (problem.contestId) {
    return `https://codeforces.com/problemset/problem/${problem.contestId}/${problem.index}`;
  }
  if (problem.problemsetName) {
    return `https://codeforces.com/problemsets/${problem.problemsetName}/problem/${problem.index}`;
  }
  return "https://codeforces.com/problemset";
}

function toExternalId(problem: CodeforcesProblem) {
  if (problem.contestId) {
    return `${problem.contestId}-${problem.index}`;
  }
  if (problem.problemsetName) {
    return `${problem.problemsetName}-${problem.index}`;
  }
  return problem.index;
}

function toTimeEstimateMinutes(rating?: number) {
  if (!rating) {
    return 30;
  }
  if (rating < 1300) {
    return 20;
  }
  if (rating < 1800) {
    return 35;
  }
  if (rating < 2200) {
    return 50;
  }
  return 70;
}

function normalizeTags(tags: string[] | undefined) {
  if (!tags || tags.length === 0) {
    return ["general"];
  }
  return tags;
}

function summarizeProblem(problem: CodeforcesProblem) {
  const rating = problem.rating ? `rated ${problem.rating}` : "unrated";
  const tags = normalizeTags(problem.tags).slice(0, 3).join(", ");
  return `Codeforces ${rating} problem tagged with ${tags}. Open source link for full statement.`;
}

export async function pullCodeforcesProblems(): Promise<ProblemSourcePullResult> {
  return pullWithLog("codeforces", async () => {
    const response = await fetchWithBackoff("https://codeforces.com/api/problemset.problems");
    if (!response.ok) {
      throw new Error(`Codeforces API request failed with status ${response.status}.`);
    }

    const payload = (await response.json()) as CodeforcesResponse;
    if (payload.status !== "OK" || !payload.result) {
      throw new Error(payload.comment || "Codeforces API returned an invalid response.");
    }

    const statsMap = new Map<string, CodeforcesProblemStat>();
    for (const stat of payload.result.problemStatistics) {
      const key = `${stat.contestId || "ps"}:${stat.index}`;
      statsMap.set(key, stat);
    }

    const maxItems = Number(process.env.CATALOG_CODEFORCES_MAX_ITEMS || "600");
    const now = new Date().toISOString();

    const items: ProblemCatalogItem[] = payload.result.problems.slice(0, maxItems).map((problem) => {
      const tags = normalizeTags(problem.tags);
      const topic = topicFromTags(tags);
      const externalId = toExternalId(problem);
      const id = makeCatalogId("codeforces", externalId);
      const stats = statsMap.get(`${problem.contestId || "ps"}:${problem.index}`);

      return {
        id,
        source: "codeforces",
        externalId,
        slug: slugify(`cf-${externalId}-${problem.name}`),
        title: problem.name,
        summary: summarizeProblem(problem),
        topic,
        topics: [topic],
        tags,
        difficulty: difficultyFromRating(problem.rating ?? null),
        timeEstimateMin: toTimeEstimateMinutes(problem.rating),
        canonicalUrl: toCanonicalUrl(problem),
        sourcePolicy: "deeplink",
        starterCode: defaultStarterCode(problem.name),
        visibleTests: [],
        hiddenTests: [],
        stats: {
          accepted: stats?.solvedCount,
          rating: problem.rating
        },
        updatedAt: now
      };
    });

    return { items };
  });
}
