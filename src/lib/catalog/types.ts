import type { RunnerLanguage } from "@/lib/runner";

export type ProblemSource = "internal" | "codeforces" | "leetcode" | "gfg" | "codechef";
export type ProblemDifficulty = "Easy" | "Medium" | "Hard";

export type ProblemTestCase = {
  label: string;
  input: string;
  expected: string;
  hidden?: boolean;
};

export type ProblemCatalogItem = {
  id: string;
  source: ProblemSource;
  externalId: string;
  slug: string;
  title: string;
  summary: string;
  topic: string;
  topics: string[];
  tags: string[];
  difficulty: ProblemDifficulty;
  timeEstimateMin: number;
  canonicalUrl: string;
  sourcePolicy: "embedded" | "deeplink";
  statement?: string;
  inputFormat?: string;
  outputFormat?: string;
  constraints?: string[];
  starterCode: Record<RunnerLanguage, string>;
  visibleTests: ProblemTestCase[];
  hiddenTests: ProblemTestCase[];
  stats?: {
    accepted?: number;
    submissions?: number;
    rating?: number;
  };
  updatedAt: string;
};

export type ProblemCatalogSyncLog = {
  source: ProblemSource;
  status: "ok" | "error";
  syncedAt: string;
  fetched: number;
  durationMs: number;
  message?: string;
  incrementalCursor?: string;
};

export type ProblemCatalogQuery = {
  topic?: string;
  difficulty?: ProblemDifficulty;
  source?: ProblemSource;
  search?: string;
  cursor?: string;
  limit?: number;
};

export type ProblemCatalogPage = {
  items: ProblemCatalogItem[];
  nextCursor: string | null;
  total: number;
  sections: Array<{ topic: string; count: number }>;
  syncLogs: ProblemCatalogSyncLog[];
};

export type ProblemSourcePullResult = {
  items: ProblemCatalogItem[];
  log: ProblemCatalogSyncLog;
};
