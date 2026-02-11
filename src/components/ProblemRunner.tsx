"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

const LANGUAGES = ["Python", "Java", "C++"] as const;
const MAX_ATTEMPTS = 8;
const ATTEMPT_UPDATE_EVENT = "algoforge:attempts:update";
let hydrationReady = false;
const hydrationListeners = new Set<() => void>();

type Language = (typeof LANGUAGES)[number];

type SampleCase = {
  label: string;
  input: string;
  output: string;
};

type StarterCode = Record<Language, string>;

type ProblemRunnerProps = {
  title: string;
  problemSlug: string;
  samples: SampleCase[];
  starterCode: StarterCode;
};

type RunMode = "sample" | "custom" | "tests";

type Verdict = "Ready" | "Running" | "Accepted" | "Wrong Answer" | "Error" | "Pending";

type TestResult = {
  label: string;
  status: "Pending" | "Passed" | "Failed" | "Error" | "Ran";
  output?: string;
  expected?: string;
  timeMs?: number;
  stderr?: string;
};

type AttemptRecord = {
  id: string;
  runAt: string;
  language: Language;
  mode: RunMode;
  verdict: Verdict;
  runtimeMs: number;
  executionMs?: number;
  cacheStatus?: CacheStatus;
};

type CacheStatus = "HIT" | "MISS" | "BYPASS";

type RunnerMetaState = {
  cacheStatus: CacheStatus;
  rateLimit: number | null;
  rateRemaining: number | null;
  rateResetSec: number | null;
  queueMs: number | null;
};

type ExecuteResponse = {
  results: Array<{
    stdout: string;
    stderr: string;
    exitCode: number | null;
    timeMs: number;
    expected?: string;
    passed?: boolean;
  }>;
  meta?: {
    cacheStatus?: CacheStatus;
    rateLimit?: {
      limit?: number;
      remaining?: number;
      resetSec?: number;
    };
    queueMs?: number;
  };
  error?: string;
};

type RunSummary = {
  verdict: Verdict;
  runtimeMs: number;
  output: string;
};

function storageKey(problemSlug: string) {
  return `algoforge:attempts:${problemSlug}`;
}

function readAttempts(problemSlug: string) {
  if (typeof window === "undefined") {
    return [] as AttemptRecord[];
  }

  try {
    const raw = window.localStorage.getItem(storageKey(problemSlug));
    if (!raw) {
      return [] as AttemptRecord[];
    }
    const parsed = JSON.parse(raw) as AttemptRecord[];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_ATTEMPTS) : [];
  } catch {
    return [] as AttemptRecord[];
  }
}

function subscribeAttempts(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handler = () => onStoreChange();
  window.addEventListener(ATTEMPT_UPDATE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(ATTEMPT_UPDATE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function notifyAttemptUpdate() {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new Event(ATTEMPT_UPDATE_EVENT));
}

function subscribeHydration(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  hydrationListeners.add(onStoreChange);

  if (!hydrationReady) {
    hydrationReady = true;
    queueMicrotask(() => {
      for (const listener of hydrationListeners) {
        listener();
      }
    });
  }

  return () => {
    hydrationListeners.delete(onStoreChange);
  };
}

function getHydrationSnapshot() {
  return hydrationReady;
}

function formatRunTime(isoValue: string) {
  const parsed = new Date(isoValue);
  if (Number.isNaN(parsed.getTime())) {
    return isoValue;
  }
  return parsed.toLocaleString();
}

export function ProblemRunner({
  title,
  problemSlug,
  samples,
  starterCode
}: ProblemRunnerProps) {
  const [language, setLanguage] = useState<Language>("Python");
  const [codeByLang, setCodeByLang] = useState<Record<Language, string>>(() => starterCode);
  const [runMode, setRunMode] = useState<RunMode>("sample");
  const [customInput, setCustomInput] = useState<string>("");
  const [output, setOutput] = useState<string>(() => samples[0]?.output ?? "");
  const [verdict, setVerdict] = useState<Verdict>("Ready");
  const [runtime, setRuntime] = useState<string>("-");
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [runnerMeta, setRunnerMeta] = useState<RunnerMetaState>({
    cacheStatus: "BYPASS",
    rateLimit: null,
    rateRemaining: null,
    rateResetSec: null,
    queueMs: null
  });
  const attempts = useSyncExternalStore(
    subscribeAttempts,
    () => readAttempts(problemSlug),
    () => [] as AttemptRecord[]
  );

  const sampleCase = useMemo(() => samples[0], [samples]);
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    getHydrationSnapshot,
    () => false
  );

  const toNumber = (value: string | null | undefined) => {
    if (value === null || value === undefined) {
      return null;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  };

  const persistAttempts = useCallback((nextAttempts: AttemptRecord[]) => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      window.localStorage.setItem(storageKey(problemSlug), JSON.stringify(nextAttempts));
      notifyAttemptUpdate();
    } catch {
      // Ignore localStorage failures; runner remains usable.
    }
  }, [problemSlug]);

  const recordAttempt = useCallback((entry: Omit<AttemptRecord, "id">) => {
    const nextEntry: AttemptRecord = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
    };

    const nextAttempts = [nextEntry, ...attempts].slice(0, MAX_ATTEMPTS);
    persistAttempts(nextAttempts);
  }, [attempts, persistAttempts]);

  const updateResultsFromResponse = (
    response: ExecuteResponse,
    labels: string[],
    withExpected: boolean
  ): RunSummary => {
    if (response.error) {
      setVerdict("Error");
      setOutput(response.error);
      setRuntime("-");
      setTestResults(
        labels.map((label) => ({
          label,
          status: "Error",
          output: response.error
        }))
      );
      return {
        verdict: "Error",
        runtimeMs: 0,
        output: response.error
      };
    }

    const results = response.results.map((result, index) => {
      const status = result.exitCode !== 0
        ? "Error"
        : withExpected
          ? result.passed
            ? "Passed"
            : "Failed"
          : "Ran";

      return {
        label: labels[index] ?? `Test ${index + 1}`,
        status,
        output: result.stdout.trim(),
        expected: result.expected,
        timeMs: result.timeMs,
        stderr: result.stderr
      } as TestResult;
    });

    setTestResults(results);

    const combinedRuntime = results
      .map((item) => item.timeMs ?? 0)
      .reduce((acc, cur) => acc + cur, 0);

    setRuntime(`${combinedRuntime}ms`);

    let nextVerdict: Verdict = "Pending";
    if (withExpected) {
      const anyError = results.some((item) => item.status === "Error");
      const anyFailed = results.some((item) => item.status === "Failed");
      if (anyError) {
        nextVerdict = "Error";
      } else if (anyFailed) {
        nextVerdict = "Wrong Answer";
      } else {
        nextVerdict = "Accepted";
      }
    }

    setVerdict(nextVerdict);

    const firstResult = results[0];
    const nextOutput = firstResult?.output?.trim() || firstResult?.stderr?.trim() || "No output";
    setOutput(nextOutput);

    return {
      verdict: nextVerdict,
      runtimeMs: combinedRuntime,
      output: nextOutput
    };
  };

  const runExecution = async (mode: RunMode) => {
    const code = codeByLang[language]?.trim();
    if (!code) {
      setVerdict("Error");
      setOutput("Error: submission is empty.");
      setRuntime("-");
      return;
    }

    setVerdict("Running");
    setOutput("Running...");

    let tests: Array<{ input: string; expected?: string; label?: string }> = [];
    if (mode === "sample") {
      if (!sampleCase) {
        setVerdict("Error");
        setOutput("Error: no sample input available.");
        return;
      }
      tests = [{ input: sampleCase.input, expected: sampleCase.output, label: sampleCase.label }];
      setTestResults([
        { label: sampleCase.label, status: "Pending", expected: sampleCase.output }
      ]);
    }

    if (mode === "custom") {
      if (!customInput.trim()) {
        setVerdict("Error");
        setOutput("Error: custom input is empty.");
        setRuntime("-");
        return;
      }
      tests = [{ input: customInput.trim(), label: "Custom" }];
      setTestResults([]);
    }

    if (mode === "tests") {
      tests = samples.map((sample) => ({
        input: sample.input,
        expected: sample.output,
        label: sample.label
      }));
      setTestResults(
        samples.map((sample) => ({
          label: sample.label,
          status: "Pending",
          expected: sample.output
        }))
      );
    }

    const requestStartedAt = performance.now();

    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language,
          code,
          tests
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
        rateLimit:
          toNumber(response.headers.get("x-ratelimit-limit")) ??
          payload.meta?.rateLimit?.limit ??
          null,
        rateRemaining:
          toNumber(response.headers.get("x-ratelimit-remaining")) ??
          payload.meta?.rateLimit?.remaining ??
          null,
        rateResetSec:
          toNumber(response.headers.get("x-ratelimit-reset")) ??
          payload.meta?.rateLimit?.resetSec ??
          null,
        queueMs:
          toNumber(response.headers.get("x-runner-queue-ms")) ??
          payload.meta?.queueMs ??
          null
      });

      const requestLatencyMs = Math.max(1, Math.round(performance.now() - requestStartedAt));

      const summary = updateResultsFromResponse(
        response.ok ? payload : { results: [], error: payload.error ?? "Runner error" },
        tests.map((test) => test.label ?? "Test"),
        mode !== "custom"
      );

      recordAttempt({
        runAt: new Date().toISOString(),
        language,
        mode,
        verdict: summary.verdict,
        runtimeMs: requestLatencyMs,
        executionMs: summary.runtimeMs,
        cacheStatus
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Runner error";
      const requestLatencyMs = Math.max(1, Math.round(performance.now() - requestStartedAt));
      setVerdict("Error");
      setOutput(message);
      setRuntime("-");
      setRunnerMeta((prev) => ({ ...prev, cacheStatus: "BYPASS" }));
      recordAttempt({
        runAt: new Date().toISOString(),
        language,
        mode,
        verdict: "Error",
        runtimeMs: requestLatencyMs,
        executionMs: 0,
        cacheStatus: "BYPASS"
      });
    }
  };

  const handleReset = () => {
    setCodeByLang((prev) => ({
      ...prev,
      [language]: starterCode[language]
    }));
  };

  return (
    <div className="glass rounded-3xl p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-white/50">
            Problem Runner
          </div>
          <h2 className="mt-2 text-2xl font-semibold">Run your solution</h2>
          <div className="mt-2 text-sm text-white/60">{title}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
                language === lang
                  ? "bg-electric text-ink"
                  : "border border-white/20 text-white/60 hover:text-white"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex items-center justify-between text-xs text-white/60">
            <span className="uppercase tracking-[0.2em]">Editor</span>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/60 hover:text-white"
            >
              Reset template
            </button>
          </div>
          <textarea
            value={codeByLang[language]}
            onChange={(event) =>
              setCodeByLang((prev) => ({
                ...prev,
                [language]: event.target.value
              }))
            }
            className="mt-3 h-[360px] w-full rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-xs text-white/80 outline-none focus:border-electric/60"
          />
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-white/60">
            <span className="rounded-full bg-white/10 px-3 py-1">Auto-save</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Language templates</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Complexity guide</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {["sample", "custom", "tests"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setRunMode(mode as RunMode)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
                  runMode === mode
                    ? "bg-white/10 text-white"
                    : "border border-white/20 text-white/50 hover:text-white"
                }`}
              >
                {mode} run
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-white/50">
              Input
            </div>
            {runMode === "sample" && sampleCase ? (
              <pre className="mt-3 whitespace-pre-wrap text-xs text-white/80">
                {sampleCase.input}
              </pre>
            ) : null}
            {runMode === "custom" ? (
              <textarea
                value={customInput}
                onChange={(event) => setCustomInput(event.target.value)}
                placeholder="Paste custom input here"
                className="mt-3 h-32 w-full rounded-xl border border-white/10 bg-black/40 p-3 text-xs text-white/80 outline-none focus:border-electric/60"
              />
            ) : null}
            {runMode === "tests" ? (
              <div className="mt-3 grid gap-2">
                {samples.map((sample) => (
                  <div
                    key={sample.label}
                    className="rounded-xl border border-white/10 bg-black/30 p-3 text-xs text-white/80"
                  >
                    <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                      {sample.label}
                    </div>
                    <pre className="mt-2 whitespace-pre-wrap">{sample.input}</pre>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span className="uppercase tracking-[0.2em]">Output</span>
              <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em]">
                {verdict}
              </span>
            </div>
            <pre className="mt-3 whitespace-pre-wrap text-xs text-white/80">
              {output}
            </pre>
            <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/40">
              Runtime: {runtime}
            </div>
          </div>
          <button
            type="button"
            onClick={() => runExecution(runMode)}
            className="w-full rounded-full bg-electric px-4 py-3 text-sm font-semibold text-ink shadow-glow transition hover:shadow-lg hover:shadow-electric/40"
          >
            Run {runMode}
          </button>
          <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-white/70">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">Cache</div>
                <div className="mt-1">{runnerMeta.cacheStatus}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">Queue wait</div>
                <div className="mt-1">
                  {runnerMeta.queueMs !== null ? `${runnerMeta.queueMs}ms` : "-"}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                  Rate budget
                </div>
                <div className="mt-1">
                  {runnerMeta.rateRemaining !== null && runnerMeta.rateLimit !== null
                    ? `${runnerMeta.rateRemaining}/${runnerMeta.rateLimit}`
                    : "-"}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                  Reset in
                </div>
                <div className="mt-1">
                  {runnerMeta.rateResetSec !== null ? `${runnerMeta.rateResetSec}s` : "-"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-xs uppercase tracking-[0.2em] text-white/50">Run tests</div>
        <div className="mt-4 grid gap-3">
          {samples.map((sample, index) => {
            const result = testResults[index];
            return (
              <div
                key={sample.label}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs"
              >
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                    {sample.label}
                  </div>
                  <div className="mt-1 text-white/80">
                    Expected: {sample.output}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.2em] ${
                      result?.status === "Passed"
                        ? "bg-electric text-ink"
                        : result?.status === "Failed"
                          ? "bg-ember text-ink"
                          : result?.status === "Error"
                            ? "bg-white/10 text-white"
                            : "border border-white/20 text-white/50"
                    }`}
                  >
                    {result?.status ?? "Pending"}
                  </span>
                  <span className="text-white/50">
                    {result?.timeMs ? `${result.timeMs}ms` : "-"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs uppercase tracking-[0.2em] text-white/50">Recent runs</div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-white/40">
            Stored per problem
          </div>
        </div>
        <div className="mt-4 grid gap-3">
          {!isHydrated ? (
            <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-white/60">
              Loading run history...
            </div>
          ) : attempts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-white/60">
              No runs yet for this problem.
            </div>
          ) : (
            attempts.map((attempt) => (
              <div
                key={attempt.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs"
              >
                <div className="text-white/80">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                    {formatRunTime(attempt.runAt)}
                  </div>
                  <div className="mt-1">
                    {attempt.language} · {attempt.mode} run
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/50">
                    {attempt.cacheStatus || "BYPASS"} cache
                    {typeof attempt.executionMs === "number" ? ` · exec ${attempt.executionMs}ms` : ""}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/50">{attempt.runtimeMs}ms</span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.2em] ${
                      attempt.verdict === "Accepted"
                        ? "bg-electric text-ink"
                        : attempt.verdict === "Wrong Answer"
                          ? "bg-ember text-ink"
                          : attempt.verdict === "Error"
                            ? "bg-white/10 text-white"
                            : "border border-white/20 text-white/60"
                    }`}
                  >
                    {attempt.verdict}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
