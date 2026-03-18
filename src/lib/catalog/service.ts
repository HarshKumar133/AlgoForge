import { cursorFromOffset, offsetFromCursor } from "@/lib/catalog/normalize";
import { pullCodeforcesProblems } from "@/lib/catalog/sources/codeforces";
import { pullInternalProblems } from "@/lib/catalog/sources/internal";
import { pullCodechefLinks, pullGfgLinks, pullLeetcodeLinks } from "@/lib/catalog/sources/linked";
import type {
  ProblemCatalogItem,
  ProblemCatalogPage,
  ProblemCatalogQuery,
  ProblemCatalogSyncLog
} from "@/lib/catalog/types";

type CatalogState = {
  items: ProblemCatalogItem[];
  byId: Map<string, ProblemCatalogItem>;
  bySlug: Map<string, ProblemCatalogItem>;
  syncLogs: ProblemCatalogSyncLog[];
  lastSyncedAt: number;
  syncPromise: Promise<void> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var __algoforgeCatalogState: CatalogState | undefined;
}

function createState(): CatalogState {
  return {
    items: [],
    byId: new Map(),
    bySlug: new Map(),
    syncLogs: [],
    lastSyncedAt: 0,
    syncPromise: null
  };
}

function getState() {
  if (!globalThis.__algoforgeCatalogState) {
    globalThis.__algoforgeCatalogState = createState();
  }
  return globalThis.__algoforgeCatalogState;
}

function readPositiveInt(name: string, fallback: number) {
  const raw = Number(process.env[name] || "");
  if (!Number.isFinite(raw) || raw <= 0) {
    return fallback;
  }
  return Math.floor(raw);
}

const SYNC_TTL_MS = readPositiveInt("CATALOG_SYNC_TTL_MS", 10 * 60 * 1000);
const MAX_CATALOG_ITEMS = readPositiveInt("CATALOG_MAX_ITEMS", 1800);
const DEFAULT_PAGE_LIMIT = 24;
const MAX_PAGE_LIMIT = 60;

function sortCatalog(a: ProblemCatalogItem, b: ProblemCatalogItem) {
  const sourceOrder = {
    internal: 0,
    codeforces: 1,
    leetcode: 2,
    gfg: 3,
    codechef: 4
  } as const;

  const sourceDelta = sourceOrder[a.source] - sourceOrder[b.source];
  if (sourceDelta !== 0) {
    return sourceDelta;
  }

  const difficultyOrder = { Easy: 0, Medium: 1, Hard: 2 } as const;
  const difficultyDelta = difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
  if (difficultyDelta !== 0) {
    return difficultyDelta;
  }

  return a.title.localeCompare(b.title);
}

function buildSections(items: ProblemCatalogItem[]) {
  const counts = new Map<string, number>();
  for (const item of items) {
    const key = item.topic || "General";
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
}

async function syncCatalog(force = false) {
  const state = getState();
  const isFresh = Date.now() - state.lastSyncedAt < SYNC_TTL_MS;

  if (!force && isFresh && state.items.length > 0) {
    return;
  }

  if (state.syncPromise) {
    await state.syncPromise;
    return;
  }

  state.syncPromise = (async () => {
    const [internal, codeforces, leetcode, gfg, codechef] = await Promise.all([
      pullInternalProblems(),
      pullCodeforcesProblems(),
      pullLeetcodeLinks(),
      pullGfgLinks(),
      pullCodechefLinks()
    ]);

    const syncLogs = [internal.log, codeforces.log, leetcode.log, gfg.log, codechef.log];

    const mergedById = new Map<string, ProblemCatalogItem>();
    for (const result of [internal, codeforces, leetcode, gfg, codechef]) {
      for (const item of result.items) {
        mergedById.set(item.id, item);
      }
    }

    const allItems = Array.from(mergedById.values()).sort(sortCatalog).slice(0, MAX_CATALOG_ITEMS);

    const byId = new Map<string, ProblemCatalogItem>();
    const bySlug = new Map<string, ProblemCatalogItem>();
    for (const item of allItems) {
      byId.set(item.id, item);
      bySlug.set(item.slug, item);
    }

    state.items = allItems;
    state.byId = byId;
    state.bySlug = bySlug;
    state.syncLogs = syncLogs;
    state.lastSyncedAt = Date.now();
  })().finally(() => {
    state.syncPromise = null;
  });

  await state.syncPromise;
}

function filterItems(items: ProblemCatalogItem[], query: ProblemCatalogQuery) {
  const source = query.source?.trim().toLowerCase();
  const topic = query.topic?.trim().toLowerCase();
  const difficulty = query.difficulty?.trim();
  const search = query.search?.trim().toLowerCase();

  return items.filter((item) => {
    if (source && item.source !== source) {
      return false;
    }

    if (difficulty && item.difficulty !== difficulty) {
      return false;
    }

    if (topic && item.topic.toLowerCase() !== topic && !item.topics.some((entry) => entry.toLowerCase() === topic)) {
      return false;
    }

    if (!search) {
      return true;
    }

    const haystack = [item.title, item.summary, item.topic, item.tags.join(" "), item.source].join(" ").toLowerCase();
    return haystack.includes(search);
  });
}

export async function getProblemCatalogPage(query: ProblemCatalogQuery = {}): Promise<ProblemCatalogPage> {
  await syncCatalog(false);
  const state = getState();

  const sourceFiltered = filterItems(state.items, {
    ...query,
    topic: undefined
  });
  const sections = buildSections(sourceFiltered);

  const filtered = filterItems(state.items, query);

  const limit = Math.min(MAX_PAGE_LIMIT, Math.max(1, query.limit || DEFAULT_PAGE_LIMIT));
  const offset = offsetFromCursor(query.cursor);
  const paged = filtered.slice(offset, offset + limit);
  const nextOffset = offset + paged.length;
  const nextCursor = nextOffset < filtered.length ? cursorFromOffset(nextOffset) : null;

  return {
    items: paged,
    nextCursor,
    total: filtered.length,
    sections,
    syncLogs: state.syncLogs
  };
}

export async function getProblemById(problemId: string) {
  await syncCatalog(false);
  const state = getState();
  const direct = state.byId.get(problemId);
  if (direct) {
    return direct;
  }

  const bySlug = state.bySlug.get(problemId);
  if (bySlug) {
    return bySlug;
  }

  return null;
}

export async function getProblemBySlug(slug: string) {
  await syncCatalog(false);
  const state = getState();
  return state.bySlug.get(slug) || null;
}

export async function forceSyncProblemCatalog() {
  await syncCatalog(true);
  const state = getState();
  return {
    total: state.items.length,
    syncLogs: state.syncLogs,
    syncedAt: new Date(state.lastSyncedAt).toISOString()
  };
}

export async function getCatalogSyncLogs() {
  await syncCatalog(false);
  return getState().syncLogs;
}
