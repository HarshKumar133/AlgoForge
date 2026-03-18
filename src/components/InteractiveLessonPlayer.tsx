"use client";

import { useMemo, useRef, useState } from "react";
import type { Lesson } from "@/lib/lessons";
import { PremiumCodeEditor } from "@/components/PremiumCodeEditor";
import { SplitPane } from "@/components/SplitPane";

const LANGUAGES = ["Python", "Java", "C++"] as const;

type Language = (typeof LANGUAGES)[number];
type CacheStatus = "HIT" | "MISS" | "BYPASS";

type TestResult = {
  label: string;
  status: "Pending" | "Passed" | "Failed" | "Error" | "Ran";
  output?: string;
  expected?: string;
  hidden?: boolean;
  timeMs?: number;
  diagnostic?: string;
};

type ExecuteResponse = {
  results: Array<{
    label: string;
    stdout: string;
    stderr: string;
    exitCode: number | null;
    timeMs: number;
    expected?: string;
    passed?: boolean;
    hidden?: boolean;
    diagnostic?: string;
  }>;
  meta?: {
    cacheStatus?: CacheStatus;
    queueMs?: number;
    rateLimit?: {
      limit?: number;
      remaining?: number;
      resetSec?: number;
    };
  };
  error?: string;
};

type RunnerMetaState = {
  cacheStatus: CacheStatus;
  queueMs: number | null;
  rateLimit: number | null;
  rateRemaining: number | null;
  rateResetSec: number | null;
};

function progressKey(lessonId: string) {
  return `algoforge:lesson-progress:${lessonId}`;
}

function formatSeconds(total: number) {
  const minutes = Math.floor(total / 60)
    .toString()
    .padStart(2, "0");
  const seconds = Math.floor(total % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function toNumber(value: string | null | undefined) {
  if (value === null || value === undefined) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function InteractiveLessonPlayer({ lesson }: { lesson: Lesson }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeCheckpointId, setActiveCheckpointId] = useState<string>(lesson.checkpoints[0]?.id || "");
  const [language, setLanguage] = useState<Language>("Python");
  const [codeByCheckpoint, setCodeByCheckpoint] = useState<Record<string, Record<Language, string>>>(() => {
    const seeded: Record<string, Record<Language, string>> = {};
    for (const checkpoint of lesson.checkpoints) {
      seeded[checkpoint.id] = {
        Python: checkpoint.starterCode.Python,
        Java: checkpoint.starterCode.Java,
        "C++": checkpoint.starterCode["C++"]
      };
    }
    return seeded;
  });

  const [output, setOutput] = useState("Press run on a checkpoint to execute code.");
  const [verdict, setVerdict] = useState<"Ready" | "Running" | "Accepted" | "Wrong Answer" | "Error">("Ready");
  const [runtime, setRuntime] = useState("-");
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [runnerMeta, setRunnerMeta] = useState<RunnerMetaState>({
    cacheStatus: "BYPASS",
    queueMs: null,
    rateLimit: null,
    rateRemaining: null,
    rateResetSec: null
  });
  const [resultAnimationSeed, setResultAnimationSeed] = useState(0);
  const [completed, setCompleted] = useState<string[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      const raw = window.localStorage.getItem(progressKey(lesson.id));
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as string[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const activeCheckpoint = useMemo(
    () => lesson.checkpoints.find((checkpoint) => checkpoint.id === activeCheckpointId) || lesson.checkpoints[0],
    [activeCheckpointId, lesson.checkpoints]
  );

  if (!activeCheckpoint) {
    return (
      <div className="glass rounded-3xl p-6 shadow-card">
        No checkpoints found for this lesson.
      </div>
    );
  }

  const activeCode = codeByCheckpoint[activeCheckpoint.id]?.[language] || activeCheckpoint.starterCode[language];

  const persistCompleted = (next: string[]) => {
    setCompleted(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(progressKey(lesson.id), JSON.stringify(next));
    }
  };

  const seekToCheckpoint = (checkpointId: string) => {
    const checkpoint = lesson.checkpoints.find((entry) => entry.id === checkpointId);
    if (!checkpoint) {
      return;
    }

    setActiveCheckpointId(checkpointId);
    if (videoRef.current) {
      videoRef.current.currentTime = checkpoint.timestampSec;
      videoRef.current.pause();
    }
  };

  const runCheckpoint = async (action: "run" | "submit") => {
    const code = activeCode.trim();
    if (!code) {
      setVerdict("Error");
      setOutput("Code is empty.");
      return;
    }

    const visibleTests = activeCheckpoint.tests
      .filter((test) => !test.hidden)
      .map((test) => ({ input: test.input, expected: test.expected, label: test.label }));

    if (action === "run" && visibleTests.length === 0) {
      setVerdict("Error");
      setOutput("No visible tests on this checkpoint.");
      return;
    }

    setVerdict("Running");
    setOutput("Running...");
    setTestResults(
      action === "run"
        ? visibleTests.map((test) => ({ label: test.label, status: "Pending", expected: test.expected }))
        : [{ label: "Hidden tests", status: "Pending", hidden: true }]
    );

    const startedAt = performance.now();

    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          language,
          code,
          mode: action,
          problemId: activeCheckpoint.problemId,
          lessonId: lesson.id,
          checkpointId: activeCheckpoint.id,
          tests: action === "run" ? visibleTests : undefined
        })
      });

      const payload = (await response.json()) as ExecuteResponse;

      const headerCacheStatus = response.headers.get("x-runner-cache");
      const cacheStatus: CacheStatus =
        headerCacheStatus === "HIT" || headerCacheStatus === "MISS" || headerCacheStatus === "BYPASS"
          ? headerCacheStatus
          : payload.meta?.cacheStatus || "BYPASS";

      setRunnerMeta({
        cacheStatus,
        queueMs: toNumber(response.headers.get("x-runner-queue-ms")) ?? payload.meta?.queueMs ?? null,
        rateLimit:
          toNumber(response.headers.get("x-ratelimit-limit")) ?? payload.meta?.rateLimit?.limit ?? null,
        rateRemaining:
          toNumber(response.headers.get("x-ratelimit-remaining")) ?? payload.meta?.rateLimit?.remaining ?? null,
        rateResetSec:
          toNumber(response.headers.get("x-ratelimit-reset")) ?? payload.meta?.rateLimit?.resetSec ?? null
      });

      if (!response.ok || payload.error) {
        setVerdict("Error");
        setOutput(payload.error || "Runner request failed.");
        setRuntime("-");
        setResultAnimationSeed((prev) => prev + 1);
        return;
      }

      const mapped = payload.results.map((result) => {
        const hasVerdict = typeof result.passed === "boolean";
        return {
          label: result.label,
          status:
            result.exitCode !== 0
              ? "Error"
              : hasVerdict
                ? result.passed
                  ? "Passed"
                  : "Failed"
                : "Ran",
          output: result.stdout.trim(),
          expected: result.expected,
          hidden: result.hidden,
          timeMs: result.timeMs,
          diagnostic: result.diagnostic
        } as TestResult;
      });

      setResultAnimationSeed((prev) => prev + 1);
      setTestResults(mapped);

      const hasError = mapped.some((item) => item.status === "Error");
      const hasFailed = mapped.some((item) => item.status === "Failed");

      if (hasError) {
        setVerdict("Error");
      } else if (hasFailed) {
        setVerdict("Wrong Answer");
      } else {
        setVerdict("Accepted");
      }

      const totalRuntime = mapped.reduce((acc, item) => acc + (item.timeMs || 0), 0);
      setRuntime(`${totalRuntime}ms`);
      setOutput(
        mapped[0]?.output || mapped[0]?.diagnostic || "Execution finished without output."
      );

      if (action === "submit" && !hasError && !hasFailed) {
        const nextCompleted = Array.from(new Set([...completed, activeCheckpoint.id]));
        persistCompleted(nextCompleted);
      }

      const requestRuntime = Math.max(1, Math.round(performance.now() - startedAt));
      setRuntime(`${totalRuntime}ms (request ${requestRuntime}ms)`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Runner request failed.";
      setVerdict("Error");
      setOutput(message);
      setRuntime("-");
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass card-sheen rounded-3xl border border-white/15 p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Interactive lesson</div>
            <h2 className="mt-2 text-2xl font-semibold text-mist">{lesson.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-haze">{lesson.description}</p>
          </div>
          <div className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.2em] text-haze">
            {completed.length}/{lesson.checkpoints.length} checkpoints complete
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-white/12 bg-black/45 p-2">
          <video
            ref={videoRef}
            controls
            className="h-[320px] w-full rounded-xl object-cover bg-black"
            src={lesson.video.playbackUrl}
            poster={lesson.video.posterUrl}
            preload="metadata"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {lesson.checkpoints.map((checkpoint) => {
            const isActive = checkpoint.id === activeCheckpoint.id;
            const isDone = completed.includes(checkpoint.id);
            return (
              <button
                key={checkpoint.id}
                type="button"
                onClick={() => seekToCheckpoint(checkpoint.id)}
                className={`rounded-full border px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
                  isActive
                    ? "border-electric/40 bg-electric/10 text-electric"
                    : isDone
                      ? "border-electric/40 bg-electric/5 text-electric"
                      : "border-white/20 bg-white/[0.03] text-haze hover:text-mist"
                }`}
              >
                {formatSeconds(checkpoint.timestampSec)} · {checkpoint.title}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <SplitPane
          storageKey={`algoforge:split:lesson-player:${lesson.id}`}
          left={
            <div className="editor-chrome">
              <div className="editor-command-strip">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-haze">Checkpoint</div>
                  <h3 className="mt-1 text-lg font-semibold text-mist">{activeCheckpoint.title}</h3>
                </div>
                <div className="flex gap-2">
                  {LANGUAGES.map((entry) => (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => setLanguage(entry)}
                      className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
                        language === entry
                          ? "border-electric/40 bg-electric/10 text-electric"
                          : "border-white/20 bg-white/[0.03] text-haze hover:text-mist"
                      }`}
                    >
                      {entry}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm text-haze">{activeCheckpoint.notes || "No notes."}</p>
              <div className="editor-status-row">
                <span className="editor-status-pill">Cmd/Ctrl + Enter to run</span>
                <span className="editor-status-pill">Timestamp locked editor</span>
                <span className="editor-status-pill">Checkpoint-scoped tests</span>
              </div>
              <PremiumCodeEditor
                ariaLabel={`${lesson.title} checkpoint editor`}
                language={language}
                value={activeCode}
                height={388}
                onChange={(value) => {
                  setCodeByCheckpoint((prev) => ({
                    ...prev,
                    [activeCheckpoint.id]: {
                      ...(prev[activeCheckpoint.id] || {
                        Python: activeCheckpoint.starterCode.Python,
                        Java: activeCheckpoint.starterCode.Java,
                        "C++": activeCheckpoint.starterCode["C++"]
                      }),
                      [language]: value
                    }
                  }));
                }}
                onRunShortcut={() => {
                  void runCheckpoint("run");
                }}
              />

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => runCheckpoint("run")}
                  className="rounded-xl border border-aurora/45 bg-gradient-to-b from-aurora to-electric px-4 py-3 text-sm font-semibold text-ink shadow-glow transition hover:-translate-y-0.5"
                >
                  Run checkpoint
                </button>
                <button
                  type="button"
                  onClick={() => runCheckpoint("submit")}
                  className="rounded-xl border border-electric/60 px-4 py-3 text-sm font-semibold text-electric transition hover:bg-electric/10"
                >
                  Submit checkpoint
                </button>
              </div>
            </div>
          }
          right={
            <div className="space-y-4">
              <div className="glass card-sheen rounded-3xl border border-white/15 p-5 shadow-card">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-haze">
                  <span>Output</span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-1 text-[10px] text-mist">{verdict}</span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap text-xs text-mist">{output}</pre>
                <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-haze">Runtime: {runtime}</div>
              </div>

              <div className="glass card-sheen rounded-3xl border border-white/15 p-5 shadow-card text-xs text-haze">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">Cache</div>
                    <div className="mt-1 text-mist">{runnerMeta.cacheStatus}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">Queue wait</div>
                    <div className="mt-1 text-mist">{runnerMeta.queueMs !== null ? `${runnerMeta.queueMs}ms` : "-"}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">Rate budget</div>
                    <div className="mt-1 text-mist">
                      {runnerMeta.rateRemaining !== null && runnerMeta.rateLimit !== null
                        ? `${runnerMeta.rateRemaining}/${runnerMeta.rateLimit}`
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">Reset in</div>
                    <div className="mt-1 text-mist">{runnerMeta.rateResetSec !== null ? `${runnerMeta.rateResetSec}s` : "-"}</div>
                  </div>
                </div>
              </div>

              <div className="glass card-sheen rounded-3xl border border-white/15 p-5 shadow-card">
                <div className="text-xs uppercase tracking-[0.2em] text-haze">Checkpoint tests</div>
                <div className="mt-3 grid gap-3">
                  {testResults.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-haze">
                      No runs yet for this checkpoint.
                    </div>
                  ) : (
                    testResults.map((result, index) => {
                      const shouldAnimate = result.status !== "Pending";

                      return (
                        <div
                          key={`${resultAnimationSeed}-${result.label}-${index}`}
                          className={`premium-result-row rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs ${
                            shouldAnimate ? "is-animated" : ""
                          }`}
                          style={shouldAnimate ? { animationDelay: `${index * 45}ms` } : undefined}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-[11px] uppercase tracking-[0.2em] text-haze">{result.label}</div>
                            <span
                              className={`rounded-full px-2 py-1 text-[10px] uppercase tracking-[0.2em] ${
                                result.status === "Passed"
                                  ? "bg-electric text-ink"
                                  : result.status === "Failed"
                                    ? "bg-ember text-ink"
                                    : result.status === "Error"
                                      ? "bg-white/10 text-white"
                                      : "border border-white/20 text-white/60"
                              }`}
                            >
                              {result.status}
                            </span>
                          </div>
                          <div className="mt-2 text-haze">
                            {result.expected ? `Expected: ${result.expected}` : result.hidden ? "Hidden assertion" : "No expected output"}
                          </div>
                          {result.diagnostic ? (
                            <div className="mt-1 text-[11px] text-haze">{result.diagnostic}</div>
                          ) : null}
                          <div className="mt-1 text-[11px] text-haze">{result.timeMs ? `${result.timeMs}ms` : "-"}</div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
