import { createExecutionCache } from "@/lib/execute-cache";

const aiCache = createExecutionCache({
  ttlMs: Number(process.env.AI_CACHE_TTL_MS || "300000"),
  maxEntries: Number(process.env.AI_CACHE_MAX_ENTRIES || "300")
});

export function getAiCache<T>(key: string) {
  return aiCache.get<T>(key);
}

export function setAiCache<T>(key: string, value: T) {
  aiCache.set(key, value);
}
