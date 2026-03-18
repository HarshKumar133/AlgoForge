import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { getProblemCatalogPage } from "@/lib/catalog/service";
import type { ProblemDifficulty, ProblemSource } from "@/lib/catalog/types";

export const revalidate = 120;

const SOURCE_OPTIONS: Array<{ value: ProblemSource; label: string }> = [
  { value: "internal", label: "AlgoForge" },
  { value: "codeforces", label: "Codeforces" },
  { value: "leetcode", label: "LeetCode" },
  { value: "gfg", label: "GeeksforGeeks" },
  { value: "codechef", label: "CodeChef" }
];

const DIFFICULTIES: ProblemDifficulty[] = ["Easy", "Medium", "Hard"];

function asDifficulty(value: string | undefined): ProblemDifficulty | undefined {
  if (value === "Easy" || value === "Medium" || value === "Hard") {
    return value;
  }
  return undefined;
}

function asSource(value: string | undefined): ProblemSource | undefined {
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

function withQuery(base: Record<string, string | undefined | null>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(base)) {
    if (value && value.trim().length > 0) {
      params.set(key, value);
    }
  }
  const raw = params.toString();
  return raw.length > 0 ? `?${raw}` : "";
}

export default async function ProblemsPage({
  searchParams
}: {
  searchParams: Promise<{
    topic?: string;
    difficulty?: string;
    source?: string;
    search?: string;
    cursor?: string;
  }>;
}) {
  const resolved = await searchParams;
  const topic = resolved.topic?.trim() || undefined;
  const difficulty = asDifficulty(resolved.difficulty);
  const source = asSource(resolved.source);
  const search = resolved.search?.trim() || undefined;
  const cursor = resolved.cursor?.trim() || undefined;

  const page = await getProblemCatalogPage({
    topic,
    difficulty,
    source,
    search,
    cursor,
    limit: 24
  });

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-4">
          <Badge label="Problem Bank" />
          <h1 className="text-4xl font-semibold">Unlimited DSA catalog with source filters.</h1>
          <p className="max-w-2xl text-white/70">
            Browse problems by topic, difficulty, and platform. Deeplink sources are labeled clearly.
          </p>
        </div>
        <Button href="/pricing" label="Unlock All" variant="primary" />
      </div>

      <div className="glass card-sheen rounded-3xl p-5 shadow-card">
        <form method="GET" className="grid gap-4 md:grid-cols-[1.3fr_1fr_1fr_auto]">
          <input
            name="search"
            defaultValue={search || ""}
            placeholder="Search problems"
            className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none"
          />
          <select
            name="source"
            defaultValue={source || ""}
            className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none"
          >
            <option value="">All sources</option>
            {SOURCE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            name="difficulty"
            defaultValue={difficulty || ""}
            className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none"
          >
            <option value="">All difficulty</option>
            {DIFFICULTIES.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-full bg-electric px-4 py-2 text-sm font-semibold text-ink"
          >
            Apply
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={`/problems${withQuery({ search, source, difficulty, cursor: undefined })}`}
            className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
              !topic ? "border-electric/50 text-electric" : "border-white/20 text-white/65"
            }`}
          >
            All topics
          </Link>
          {page.sections.slice(0, 10).map((section) => (
            <Link
              key={section.topic}
              href={`/problems${withQuery({
                topic: section.topic,
                search,
                source,
                difficulty,
                cursor: undefined
              })}`}
              className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                topic === section.topic
                  ? "border-electric/50 text-electric"
                  : "border-white/20 text-white/65"
              }`}
            >
              {section.topic} ({section.count})
            </Link>
          ))}
        </div>
      </div>

      <div className="text-sm text-white/70">
        Showing {page.items.length} of {page.total} results
      </div>

      <div className="grid gap-4">
        {page.items.map((problem, index) => (
          <div
            key={problem.id}
            className="glass card-sheen flex flex-wrap items-center justify-between gap-4 rounded-3xl px-6 py-4 shadow-card"
          >
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50">
                Problem {index + 1}
              </div>
              <h2 className="mt-2 text-2xl font-semibold">{problem.title}</h2>
              <p className="mt-2 text-sm text-white/70">{problem.summary}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-white/60">
                <span className="rounded-full bg-white/10 px-3 py-1">{problem.topic}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">{problem.difficulty}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">{problem.source}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">~{problem.timeEstimateMin} min</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {problem.sourcePolicy === "deeplink" ? (
                <span className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60">
                  Deeplink source
                </span>
              ) : null}
              <Link href={`/problems/${problem.slug}`} className="text-sm text-electric">
                Open runner →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {page.nextCursor ? (
        <div className="flex justify-center">
          <Link
            href={`/problems${withQuery({
              topic,
              difficulty,
              source,
              search,
              cursor: page.nextCursor
            })}`}
            className="rounded-full border border-electric/60 px-5 py-2 text-sm font-semibold text-electric transition hover:bg-electric/10"
          >
            Load more
          </Link>
        </div>
      ) : null}
    </div>
  );
}
