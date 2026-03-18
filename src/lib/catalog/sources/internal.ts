import { problems } from "@/lib/data";
import { defaultStarterCode, makeCatalogId, pullWithLog, slugify, topicFromTags } from "@/lib/catalog/normalize";
import type { ProblemCatalogItem, ProblemSourcePullResult } from "@/lib/catalog/types";

function normalizeDifficulty(value: string) {
  if (value === "Easy" || value === "Medium" || value === "Hard") {
    return value;
  }
  return "Medium";
}

function summarize(statement: string, fallback: string) {
  if (fallback && fallback.trim().length > 0) {
    return fallback.trim();
  }
  const sentence = statement.split(".")[0] ?? "Practice this DSA problem.";
  return sentence.trim();
}

export async function pullInternalProblems(): Promise<ProblemSourcePullResult> {
  return pullWithLog("internal", async () => {
    const now = new Date().toISOString();
    const items: ProblemCatalogItem[] = problems.map((problem) => {
      const externalId = problem.slug;
      const id = makeCatalogId("internal", externalId);
      const topic = problem.tag || "General";
      const visibleTests = problem.samples.map((sample) => ({
        label: sample.label,
        input: sample.input,
        expected: sample.output,
        hidden: false
      }));

      const hiddenTests = problem.samples.map((sample, index) => ({
        label: `Hidden ${index + 1}`,
        input: sample.input,
        expected: sample.output,
        hidden: true
      }));

      return {
        id,
        source: "internal",
        externalId,
        slug: slugify(problem.slug),
        title: problem.title,
        summary: summarize(problem.statement, problem.summary),
        topic,
        topics: [topic, topicFromTags([problem.tag])],
        tags: [problem.tag],
        difficulty: normalizeDifficulty(problem.difficulty),
        timeEstimateMin: Number(problem.time.replace(/[^0-9]/g, "")) || 25,
        canonicalUrl: `/problems/${problem.slug}`,
        sourcePolicy: "embedded",
        statement: problem.statement,
        inputFormat: problem.inputFormat,
        outputFormat: problem.outputFormat,
        constraints: problem.constraints,
        starterCode: problem.starterCode || defaultStarterCode(problem.title),
        visibleTests,
        hiddenTests,
        updatedAt: now
      };
    });

    return { items };
  });
}
