import { createHash } from "crypto";
import type { RunnerLanguage, RunnerTest } from "@/lib/runner";

type ExecuteCacheEntry<T> = {
  value: T;
  expiresAt: number;
};

type ExecuteCacheOptions = {
  ttlMs: number;
  maxEntries?: number;
};

export function createExecutionCache({
  ttlMs,
  maxEntries = 500
}: ExecuteCacheOptions) {
  const cache = new Map<string, ExecuteCacheEntry<unknown>>();

  const prune = () => {
    const now = Date.now();
    for (const [key, entry] of cache) {
      if (entry.expiresAt <= now) {
        cache.delete(key);
      }
    }

    while (cache.size > maxEntries) {
      const oldest = cache.keys().next().value;
      if (!oldest) {
        break;
      }
      cache.delete(oldest);
    }
  };

  return {
    get<T>(key: string) {
      const entry = cache.get(key) as ExecuteCacheEntry<T> | undefined;
      if (!entry) {
        return null;
      }

      if (entry.expiresAt <= Date.now()) {
        cache.delete(key);
        return null;
      }

      return entry.value;
    },
    set<T>(key: string, value: T) {
      cache.set(key, {
        value,
        expiresAt: Date.now() + ttlMs
      });
      prune();
    },
    clear() {
      cache.clear();
    }
  };
}

export function executionCacheKey({
  language,
  code,
  tests
}: {
  language: RunnerLanguage;
  code: string;
  tests: RunnerTest[];
}) {
  const hash = createHash("sha256");
  hash.update(language);
  hash.update("\n::code::\n");
  hash.update(code);
  hash.update("\n::tests::\n");
  hash.update(
    JSON.stringify(
      tests.map((test) => ({
        input: test.input,
        expected: test.expected ?? ""
      }))
    )
  );
  return hash.digest("hex");
}
