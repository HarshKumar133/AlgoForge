import type { RunnerLanguage } from "@/lib/runner";
import { defaultStarterCode, slugify } from "@/lib/catalog/normalize";

export type HintPolicy = "open" | "guided" | "locked";

export type LessonVideoAsset = {
  provider: "mux" | "cloudflare" | "url";
  assetId: string;
  playbackUrl: string;
  posterUrl?: string;
  durationSec: number;
};

export type CheckpointTest = {
  id: string;
  label: string;
  input: string;
  expected: string;
  hidden?: boolean;
};

export type LessonCheckpoint = {
  id: string;
  title: string;
  timestampSec: number;
  problemId?: string;
  notes?: string;
  hintPolicy: HintPolicy;
  starterCode: Record<RunnerLanguage, string>;
  tests: CheckpointTest[];
};

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  description: string;
  video: LessonVideoAsset;
  checkpoints: LessonCheckpoint[];
  status: "draft" | "published";
  updatedAt: string;
};

export type CreateLessonInput = {
  title: string;
  description?: string;
  slug?: string;
  video?: Partial<LessonVideoAsset>;
};

type LessonStore = {
  lessons: Map<string, Lesson>;
};

declare global {
  // eslint-disable-next-line no-var
  var __algoforgeLessonStore: LessonStore | undefined;
}

function nowIso() {
  return new Date().toISOString();
}

function generateId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;
}

function defaultVideoAsset(): LessonVideoAsset {
  return {
    provider: "url",
    assetId: "sample-video-asset",
    playbackUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    durationSec: 620,
    posterUrl: ""
  };
}

function createDefaultCheckpoint(title: string, timestampSec: number, problemId?: string): LessonCheckpoint {
  return {
    id: generateId("chk"),
    title,
    timestampSec,
    problemId,
    notes: "Pause, inspect your current approach, then run visible tests.",
    hintPolicy: "guided",
    starterCode: defaultStarterCode(title),
    tests: [
      {
        id: generateId("test"),
        label: "Visible sample",
        input: "5\n1 2 3 4 5",
        expected: "15",
        hidden: false
      },
      {
        id: generateId("test"),
        label: "Hidden edge",
        input: "1\n0",
        expected: "0",
        hidden: true
      }
    ]
  };
}

function createSeedLessons() {
  const lesson: Lesson = {
    id: "lesson-two-pointers",
    slug: "two-pointers-warmup",
    title: "Two Pointers Warmup",
    description: "Scrimba-style interactive DSA session with editable checkpoints and sandbox execution.",
    video: defaultVideoAsset(),
    checkpoints: [
      createDefaultCheckpoint("Pointer setup", 45, "internal:skyline-hikes"),
      createDefaultCheckpoint("Window movement", 165, "internal:budget-relay"),
      createDefaultCheckpoint("Edge cases", 300, "internal:time-capsule")
    ],
    status: "published",
    updatedAt: nowIso()
  };

  return new Map<string, Lesson>([[lesson.id, lesson]]);
}

function getStore(): LessonStore {
  if (!globalThis.__algoforgeLessonStore) {
    globalThis.__algoforgeLessonStore = {
      lessons: createSeedLessons()
    };
  }
  return globalThis.__algoforgeLessonStore;
}

export function listLessons(options?: { includeDraft?: boolean }) {
  const includeDraft = options?.includeDraft ?? false;
  const all = Array.from(getStore().lessons.values());
  return all
    .filter((lesson) => includeDraft || lesson.status === "published")
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getLessonById(lessonId: string) {
  return getStore().lessons.get(lessonId) || null;
}

export function getLessonBySlug(slug: string) {
  const normalized = slugify(slug);
  return (
    Array.from(getStore().lessons.values()).find((lesson) => lesson.slug === normalized) ||
    null
  );
}

export function validateLessonForPublish(lesson: Lesson) {
  const issues: string[] = [];

  if (!lesson.title.trim()) {
    issues.push("Title is required.");
  }

  if (!lesson.video.playbackUrl.trim()) {
    issues.push("Video playback URL is required.");
  }

  if (lesson.checkpoints.length === 0) {
    issues.push("At least one checkpoint is required.");
  }

  lesson.checkpoints.forEach((checkpoint, index) => {
    if (!checkpoint.title.trim()) {
      issues.push(`Checkpoint ${index + 1}: title is required.`);
    }

    if (!Number.isFinite(checkpoint.timestampSec) || checkpoint.timestampSec < 0) {
      issues.push(`Checkpoint ${index + 1}: timestamp must be >= 0.`);
    }

    if (checkpoint.tests.length === 0) {
      issues.push(`Checkpoint ${index + 1}: at least one test is required.`);
    }

    const hasVisibleTest = checkpoint.tests.some((test) => !test.hidden);
    if (!hasVisibleTest) {
      issues.push(`Checkpoint ${index + 1}: include at least one visible test.`);
    }

    const hasHiddenTest = checkpoint.tests.some((test) => test.hidden);
    if (!hasHiddenTest) {
      issues.push(`Checkpoint ${index + 1}: include at least one hidden test.`);
    }

    const languages: RunnerLanguage[] = ["Python", "Java", "C++"];
    for (const language of languages) {
      if (!checkpoint.starterCode[language] || checkpoint.starterCode[language].trim().length === 0) {
        issues.push(`Checkpoint ${index + 1}: ${language} starter code is required.`);
      }
    }
  });

  return issues;
}

export function createLesson(input: CreateLessonInput) {
  const title = input.title.trim();
  if (!title) {
    throw new Error("Lesson title is required.");
  }

  const lessonId = generateId("lesson");
  const slug = slugify(input.slug || title);
  const video = {
    ...defaultVideoAsset(),
    ...input.video,
    playbackUrl: input.video?.playbackUrl || defaultVideoAsset().playbackUrl,
    assetId: input.video?.assetId || generateId("asset")
  };

  const lesson: Lesson = {
    id: lessonId,
    slug,
    title,
    description: input.description?.trim() || "",
    video,
    checkpoints: [createDefaultCheckpoint(`${title} Checkpoint 1`, 30)],
    status: "draft",
    updatedAt: nowIso()
  };

  getStore().lessons.set(lesson.id, lesson);
  return lesson;
}

export function updateLessonMetadata(
  lessonId: string,
  input: Partial<Pick<Lesson, "title" | "description" | "slug" | "status">> & {
    video?: Partial<LessonVideoAsset>;
  }
) {
  const lesson = getStore().lessons.get(lessonId);
  if (!lesson) {
    return null;
  }

  const nextLesson: Lesson = {
    ...lesson,
    title: input.title?.trim() || lesson.title,
    description: input.description?.trim() ?? lesson.description,
    slug: input.slug ? slugify(input.slug) : lesson.slug,
    status: input.status || lesson.status,
    video: {
      ...lesson.video,
      ...input.video,
      playbackUrl: input.video?.playbackUrl || lesson.video.playbackUrl,
      assetId: input.video?.assetId || lesson.video.assetId
    },
    updatedAt: nowIso()
  };

  getStore().lessons.set(lessonId, nextLesson);
  return nextLesson;
}

export function updateLessonCheckpoints(
  lessonId: string,
  checkpoints: LessonCheckpoint[],
  status?: Lesson["status"]
) {
  const lesson = getStore().lessons.get(lessonId);
  if (!lesson) {
    return null;
  }

  const normalizedCheckpoints = checkpoints
    .map((checkpoint, index) => ({
      ...checkpoint,
      id: checkpoint.id || generateId("chk"),
      title: checkpoint.title || `Checkpoint ${index + 1}`,
      timestampSec: Number.isFinite(checkpoint.timestampSec)
        ? Math.max(0, Math.round(checkpoint.timestampSec))
        : index * 60,
      starterCode: checkpoint.starterCode || defaultStarterCode(checkpoint.title || lesson.title),
      tests: (checkpoint.tests || []).map((test, testIndex) => ({
        id: test.id || generateId("test"),
        label: test.label || `Test ${testIndex + 1}`,
        input: test.input || "",
        expected: test.expected || "",
        hidden: Boolean(test.hidden)
      }))
    }))
    .sort((a, b) => a.timestampSec - b.timestampSec);

  const nextLesson: Lesson = {
    ...lesson,
    checkpoints: normalizedCheckpoints,
    status: status || lesson.status,
    updatedAt: nowIso()
  };

  if (nextLesson.status === "published") {
    const issues = validateLessonForPublish(nextLesson);
    if (issues.length > 0) {
      throw new Error(`Lesson validation failed: ${issues.join(" ")}`);
    }
  }

  getStore().lessons.set(lessonId, nextLesson);
  return nextLesson;
}
