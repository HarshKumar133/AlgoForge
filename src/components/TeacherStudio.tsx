"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lesson, LessonCheckpoint } from "@/lib/lessons";

type ProblemItem = {
  id: string;
  title: string;
  topic: string;
  difficulty: string;
  source: string;
};

function prettyJson(value: unknown) {
  return JSON.stringify(value, null, 2);
}

export function TeacherStudio() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLessonId, setSelectedLessonId] = useState<string>("");
  const [metaMessage, setMetaMessage] = useState<string>("");
  const [checkpointMessage, setCheckpointMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const [titleInput, setTitleInput] = useState<string>("");
  const [descriptionInput, setDescriptionInput] = useState<string>("");
  const [playbackUrlInput, setPlaybackUrlInput] = useState<string>("");
  const [statusInput, setStatusInput] = useState<"draft" | "published">("draft");
  const [checkpointsEditor, setCheckpointsEditor] = useState<string>("[]");

  const [problemSearch, setProblemSearch] = useState<string>("");
  const [problemResults, setProblemResults] = useState<ProblemItem[]>([]);

  const selectedLesson = useMemo(
    () => lessons.find((lesson) => lesson.id === selectedLessonId) || null,
    [lessons, selectedLessonId]
  );

  const loadLessons = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/lessons?includeDraft=1");
      const payload = (await response.json()) as { lessons?: Lesson[] };
      const nextLessons = payload.lessons || [];
      setLessons(nextLessons);
      if (nextLessons.length > 0 && !selectedLessonId) {
        setSelectedLessonId(nextLessons[0].id);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadLessons();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!selectedLesson) {
      return;
    }

    setTitleInput(selectedLesson.title);
    setDescriptionInput(selectedLesson.description);
    setPlaybackUrlInput(selectedLesson.video.playbackUrl);
    setStatusInput(selectedLesson.status);
    setCheckpointsEditor(prettyJson(selectedLesson.checkpoints));
  }, [selectedLesson]);

  useEffect(() => {
    const run = async () => {
      const response = await fetch(`/api/problems?limit=8&search=${encodeURIComponent(problemSearch)}`);
      const payload = (await response.json()) as { items?: ProblemItem[] };
      setProblemResults(payload.items || []);
    };

    void run();
  }, [problemSearch]);

  const createNewLesson = async () => {
    if (!titleInput.trim()) {
      setMetaMessage("Enter a title before creating a lesson.");
      return;
    }

    const response = await fetch("/api/lessons", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: titleInput,
        description: descriptionInput,
        video: {
          playbackUrl: playbackUrlInput
        }
      })
    });

    const payload = (await response.json()) as { lesson?: Lesson; error?: string };
    if (!response.ok || !payload.lesson) {
      setMetaMessage(payload.error || "Failed to create lesson.");
      return;
    }

    setMetaMessage("Lesson created.");
    await loadLessons();
    setSelectedLessonId(payload.lesson.id);
  };

  const saveMetadata = async () => {
    if (!selectedLesson) {
      return;
    }

    const response = await fetch(`/api/lessons/${selectedLesson.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: titleInput,
        description: descriptionInput,
        status: statusInput,
        video: {
          playbackUrl: playbackUrlInput
        }
      })
    });

    const payload = (await response.json()) as { lesson?: Lesson; error?: string; issues?: string[] };
    if (!response.ok) {
      setMetaMessage(payload.error || payload.issues?.join(" ") || "Metadata update failed.");
      return;
    }

    setMetaMessage("Metadata saved.");
    await loadLessons();
  };

  const saveCheckpoints = async () => {
    if (!selectedLesson) {
      return;
    }

    let checkpoints: LessonCheckpoint[];
    try {
      checkpoints = JSON.parse(checkpointsEditor) as LessonCheckpoint[];
      if (!Array.isArray(checkpoints)) {
        throw new Error("JSON must be an array of checkpoints.");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Invalid JSON";
      setCheckpointMessage(message);
      return;
    }

    const response = await fetch(`/api/lessons/${selectedLesson.id}/checkpoints`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        checkpoints,
        status: statusInput
      })
    });

    const payload = (await response.json()) as {
      checkpoints?: LessonCheckpoint[];
      error?: string;
      issues?: string[];
    };

    if (!response.ok) {
      setCheckpointMessage(payload.error || payload.issues?.join(" ") || "Failed to save checkpoints.");
      return;
    }

    setCheckpointMessage("Checkpoints saved.");
    if (payload.checkpoints) {
      setCheckpointsEditor(prettyJson(payload.checkpoints));
    }
    await loadLessons();
  };

  return (
    <div className="page-shell max-w-7xl space-y-8">
      <div className="page-hero card-sheen flex flex-wrap items-center justify-between gap-4 px-7 py-8 md:px-8">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-haze">Teacher studio</div>
          <h1 className="mt-2 text-3xl font-semibold text-mist">Interactive lesson authoring</h1>
          <p className="mt-2 text-sm text-haze">
            Build timeline checkpoints, attach problems, configure tests, and publish when validation passes.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass card-sheen rounded-3xl border border-white/15 p-5 shadow-card">
          <div className="text-xs uppercase tracking-[0.2em] text-haze">Lessons</div>
          {loading ? (
            <div className="mt-4 text-sm text-haze">Loading…</div>
          ) : (
            <div className="mt-4 grid gap-3">
              {lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setSelectedLessonId(lesson.id)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm ${
                    selectedLessonId === lesson.id
                      ? "border-electric/50 bg-electric/10 text-mist"
                      : "border-white/10 bg-black/30 text-haze"
                  }`}
                >
                  <div className="font-semibold text-mist">{lesson.title}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-haze">
                    {lesson.status} · {lesson.checkpoints.length} checkpoints
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="glass card-sheen rounded-3xl border border-white/15 p-5 shadow-card">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Metadata</div>
            <div className="mt-4 grid gap-3">
              <input
                value={titleInput}
                onChange={(event) => setTitleInput(event.target.value)}
                placeholder="Lesson title"
                className="input-shell px-3 py-2.5"
              />
              <textarea
                value={descriptionInput}
                onChange={(event) => setDescriptionInput(event.target.value)}
                placeholder="Description"
                className="input-shell h-24 px-3 py-2.5"
              />
              <input
                value={playbackUrlInput}
                onChange={(event) => setPlaybackUrlInput(event.target.value)}
                placeholder="Video playback URL"
                className="input-shell px-3 py-2.5"
              />
              <select
                value={statusInput}
                onChange={(event) => setStatusInput(event.target.value as "draft" | "published")}
                className="input-shell px-3 py-2.5"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={createNewLesson}
                className="rounded-xl border border-electric/60 px-4 py-2 text-sm font-semibold text-electric transition hover:bg-electric/10"
              >
                Create lesson
              </button>
              <button
                type="button"
                onClick={saveMetadata}
                className="rounded-xl border border-aurora/45 bg-gradient-to-b from-aurora to-electric px-4 py-2 text-sm font-semibold text-ink shadow-glow transition hover:-translate-y-0.5"
              >
                Save metadata
              </button>
            </div>
            {metaMessage ? <div className="mt-3 text-xs text-haze">{metaMessage}</div> : null}
          </div>

          <div className="glass card-sheen rounded-3xl border border-white/15 p-5 shadow-card">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Problem search</div>
            <input
              value={problemSearch}
              onChange={(event) => setProblemSearch(event.target.value)}
              placeholder="Search unified catalog"
              className="input-shell mt-3 w-full px-3 py-2.5"
            />
            <div className="mt-3 grid gap-2">
              {problemResults.map((problem) => (
                <div key={problem.id} className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs text-haze">
                  <div className="font-semibold text-mist">{problem.title}</div>
                  <div className="mt-1 text-haze">
                    {problem.id} · {problem.source} · {problem.topic} · {problem.difficulty}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass card-sheen rounded-3xl border border-white/15 p-5 shadow-card">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Checkpoint timeline JSON</div>
            <textarea
              value={checkpointsEditor}
              onChange={(event) => setCheckpointsEditor(event.target.value)}
              className="mt-3 h-[360px] w-full rounded-xl border border-white/15 bg-black/50 p-3 font-mono text-xs text-mist outline-none transition focus:border-electric/60"
            />
            <button
              type="button"
              onClick={saveCheckpoints}
              className="mt-3 rounded-xl border border-aurora/45 bg-gradient-to-b from-aurora to-electric px-4 py-2 text-sm font-semibold text-ink shadow-glow transition hover:-translate-y-0.5"
            >
              Save checkpoints
            </button>
            {checkpointMessage ? <div className="mt-3 text-xs text-haze">{checkpointMessage}</div> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
