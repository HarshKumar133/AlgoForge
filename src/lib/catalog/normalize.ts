import type { ProblemDifficulty, ProblemSource, ProblemSourcePullResult } from "@/lib/catalog/types";
import type { RunnerLanguage } from "@/lib/runner";

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function makeCatalogId(source: ProblemSource, externalId: string) {
  return `${source}:${externalId}`;
}

export function defaultStarterCode(title: string): Record<RunnerLanguage, string> {
  const banner = `${title}`;
  return {
    Python: `# ${banner}\nimport sys\n\n\ndef solve(data):\n    # TODO: implement\n    return \"\"\n\n\ndef main():\n    data = sys.stdin.read()\n    result = solve(data)\n    if result is not None:\n        sys.stdout.write(str(result))\n\n\nif __name__ == \"__main__\":\n    main()\n`,
    Java: `// ${banner}\nimport java.io.*;\n\npublic class Main {\n    static String solve(String input) {\n        // TODO: implement\n        return \"\";\n    }\n\n    public static void main(String[] args) throws Exception {\n        String input = new String(System.in.readAllBytes());\n        String output = solve(input);\n        if (output != null) {\n            System.out.print(output);\n        }\n    }\n}\n`,
    "C++": `// ${banner}\n#include <bits/stdc++.h>\nusing namespace std;\n\nstring solve(const string& input) {\n    // TODO: implement\n    return \"\";\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string input((istreambuf_iterator<char>(cin)), istreambuf_iterator<char>());\n    string out = solve(input);\n    cout << out;\n    return 0;\n}\n`
  };
}

export function difficultyFromRating(rating?: number | null): ProblemDifficulty {
  if (!rating || rating < 1400) {
    return "Easy";
  }
  if (rating < 2000) {
    return "Medium";
  }
  return "Hard";
}

export function topicFromTags(tags: string[]) {
  if (tags.length === 0) {
    return "General";
  }

  const first = tags[0] ?? "General";
  return first
    .split(/[\s_-]+/g)
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

export function cursorFromOffset(offset: number) {
  return Buffer.from(String(offset), "utf8").toString("base64");
}

export function offsetFromCursor(cursor?: string | null) {
  if (!cursor) {
    return 0;
  }
  try {
    const decoded = Buffer.from(cursor, "base64").toString("utf8");
    const value = Number(decoded);
    return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

export async function pullWithLog(
  source: ProblemSource,
  pull: () => Promise<Omit<ProblemSourcePullResult, "log">>
): Promise<ProblemSourcePullResult> {
  const started = Date.now();
  try {
    const result = await pull();
    return {
      items: result.items,
      log: {
        source,
        status: "ok",
        syncedAt: new Date().toISOString(),
        fetched: result.items.length,
        durationMs: Date.now() - started,
        incrementalCursor: String(Date.now())
      }
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown sync error";
    return {
      items: [],
      log: {
        source,
        status: "error",
        syncedAt: new Date().toISOString(),
        fetched: 0,
        durationMs: Date.now() - started,
        message
      }
    };
  }
}
