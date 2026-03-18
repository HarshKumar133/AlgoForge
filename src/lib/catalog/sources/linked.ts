import { defaultStarterCode, makeCatalogId, pullWithLog, slugify } from "@/lib/catalog/normalize";
import type {
  ProblemCatalogItem,
  ProblemDifficulty,
  ProblemSource,
  ProblemSourcePullResult
} from "@/lib/catalog/types";

type LinkedSeed = {
  source: Exclude<ProblemSource, "internal" | "codeforces">;
  externalId: string;
  title: string;
  topic: string;
  tags: string[];
  difficulty: ProblemDifficulty;
  canonicalUrl: string;
  summary: string;
};

const LINKED_SEEDS: LinkedSeed[] = [
  {
    source: "leetcode",
    externalId: "two-sum",
    title: "Two Sum",
    topic: "Array",
    tags: ["array", "hash-table"],
    difficulty: "Easy",
    canonicalUrl: "https://leetcode.com/problems/two-sum/",
    summary: "Find indices of two numbers that add up to a target."
  },
  {
    source: "leetcode",
    externalId: "longest-substring-without-repeating-characters",
    title: "Longest Substring Without Repeating Characters",
    topic: "Sliding Window",
    tags: ["sliding-window", "hash-table"],
    difficulty: "Medium",
    canonicalUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    summary: "Track a dynamic window with unique characters and maximize length."
  },
  {
    source: "leetcode",
    externalId: "binary-tree-maximum-path-sum",
    title: "Binary Tree Maximum Path Sum",
    topic: "Tree",
    tags: ["tree", "dfs", "dynamic-programming"],
    difficulty: "Hard",
    canonicalUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    summary: "Compute best root-inclusive gains while tracking the global best path."
  },
  {
    source: "gfg",
    externalId: "minimum-platforms-1587115620",
    title: "Minimum Platforms",
    topic: "Greedy",
    tags: ["greedy", "sorting"],
    difficulty: "Medium",
    canonicalUrl: "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1",
    summary: "Find the minimum number of train platforms needed at station." 
  },
  {
    source: "gfg",
    externalId: "dijkstra-algorithm-1587115620",
    title: "Dijkstra Algorithm",
    topic: "Graph",
    tags: ["graph", "shortest-path"],
    difficulty: "Medium",
    canonicalUrl: "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
    summary: "Shortest path from source to all nodes in weighted graph."
  },
  {
    source: "gfg",
    externalId: "0-1-knapsack-problem0945",
    title: "0-1 Knapsack",
    topic: "Dynamic Programming",
    tags: ["dp", "knapsack"],
    difficulty: "Hard",
    canonicalUrl: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
    summary: "Select items under capacity to maximize value."
  },
  {
    source: "codechef",
    externalId: "FLOW001",
    title: "Add Two Numbers",
    topic: "Math",
    tags: ["implementation", "math"],
    difficulty: "Easy",
    canonicalUrl: "https://www.codechef.com/problems/FLOW001",
    summary: "Read input pairs and output their sum."
  },
  {
    source: "codechef",
    externalId: "INTEST",
    title: "Enormous Input Test",
    topic: "Input Output",
    tags: ["io", "implementation"],
    difficulty: "Easy",
    canonicalUrl: "https://www.codechef.com/problems/INTEST",
    summary: "Count numbers divisible by k under fast I/O constraints."
  },
  {
    source: "codechef",
    externalId: "ZCO14003",
    title: "Smart Phone",
    topic: "Sorting",
    tags: ["sorting", "greedy"],
    difficulty: "Medium",
    canonicalUrl: "https://www.codechef.com/problems/ZCO14003",
    summary: "Find maximum revenue from sorted willingness to pay."
  }
];

async function pullLinkedSource(source: "leetcode" | "gfg" | "codechef"): Promise<ProblemSourcePullResult> {
  return pullWithLog(source, async () => {
    const now = new Date().toISOString();
    const items: ProblemCatalogItem[] = LINKED_SEEDS.filter((seed) => seed.source === source).map((seed) => {
      const id = makeCatalogId(seed.source, seed.externalId);
      return {
        id,
        source: seed.source,
        externalId: seed.externalId,
        slug: slugify(`${seed.source}-${seed.externalId}`),
        title: seed.title,
        summary: seed.summary,
        topic: seed.topic,
        topics: [seed.topic],
        tags: seed.tags,
        difficulty: seed.difficulty,
        timeEstimateMin: seed.difficulty === "Easy" ? 20 : seed.difficulty === "Medium" ? 35 : 50,
        canonicalUrl: seed.canonicalUrl,
        sourcePolicy: "deeplink",
        starterCode: defaultStarterCode(seed.title),
        visibleTests: [],
        hiddenTests: [],
        updatedAt: now
      };
    });

    return { items };
  });
}

export function pullLeetcodeLinks() {
  return pullLinkedSource("leetcode");
}

export function pullGfgLinks() {
  return pullLinkedSource("gfg");
}

export function pullCodechefLinks() {
  return pullLinkedSource("codechef");
}
