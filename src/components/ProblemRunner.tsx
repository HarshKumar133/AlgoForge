"use client";

import { useCallback, useMemo, useState } from "react";
import { PremiumCodeEditor } from "@/components/PremiumCodeEditor";
import { SplitPane } from "@/components/SplitPane";

const LANGUAGES = ["Python", "Java", "C++"] as const;
const MAX_ATTEMPTS = 8;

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
  problemId: string;
  samples: SampleCase[];
  starterCode: StarterCode;
  supportsSubmit?: boolean;
};

type RunMode = "sample" | "custom" | "tests";
type AttemptMode = RunMode | "submit";

type Verdict = "Ready" | "Running" | "Accepted" | "Wrong Answer" | "Error" | "Pending";

type TestResult = {
  label: string;
  status: "Pending" | "Passed" | "Failed" | "Error" | "Ran";
  output?: string;
  expected?: string;
  timeMs?: number;
  stderr?: string;
  hidden?: boolean;
  diagnostic?: string;
};

type AttemptRecord = {
  id: string;
  runAt: string;
  language: Language;
  mode: AttemptMode;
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
    mode?: "run" | "submit";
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
  problemId,
  samples,
  starterCode,
  supportsSubmit = true
}: ProblemRunnerProps) {
  const [language, setLanguage] = useState<Language>("Python");
  const [codeByLang, setCodeByLang] = useState<Record<Language, string>>(() => starterCode);
  const [runMode, setRunMode] = useState<RunMode>(samples.length > 0 ? "sample" : "custom");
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
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);
  const [resultAnimationSeed, setResultAnimationSeed] = useState(0);

  const sampleCase = useMemo(() => samples[0], [samples]);

  const toNumber = (value: string | null | undefined) => {
    if (value === null || value === undefined) {
      return null;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  };

  const recordAttempt = useCallback((entry: Omit<AttemptRecord, "id">) => {
    const nextEntry: AttemptRecord = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
    };

    setAttempts((prev) => [nextEntry, ...prev].slice(0, MAX_ATTEMPTS));
  }, []);

  const updateResultsFromResponse = (
    response: ExecuteResponse,
    labels: string[],
    strictVerdict: boolean
  ): RunSummary => {
    if (response.error) {
      setVerdict("Error");
      setOutput(response.error);
      setRuntime("-");
      setResultAnimationSeed((prev) => prev + 1);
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
      const hasVerdict = typeof result.passed === "boolean";
      const status = result.exitCode !== 0
        ? "Error"
        : hasVerdict
          ? result.passed
            ? "Passed"
            : "Failed"
          : "Ran";

      return {
        label: result.label || labels[index] || `Test ${index + 1}`,
        status,
        output: result.stdout.trim(),
        expected: result.expected,
        timeMs: result.timeMs,
        stderr: result.stderr,
        hidden: result.hidden,
        diagnostic: result.diagnostic
      } as TestResult;
    });

    setResultAnimationSeed((prev) => prev + 1);
    setTestResults(results);

    const combinedRuntime = results
      .map((item) => item.timeMs ?? 0)
      .reduce((acc, cur) => acc + cur, 0);

    setRuntime(`${combinedRuntime}ms`);

    let nextVerdict: Verdict = "Pending";
    const anyError = results.some((item) => item.status === "Error");
    const anyFailed = results.some((item) => item.status === "Failed");
    const hasAssertions = strictVerdict || results.some((item) => item.status === "Passed" || item.status === "Failed");

    if (hasAssertions) {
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
    const nextOutput =
      firstResult?.output?.trim() ||
      firstResult?.stderr?.trim() ||
      firstResult?.diagnostic ||
      "No output";
    setOutput(nextOutput);

    return {
      verdict: nextVerdict,
      runtimeMs: combinedRuntime,
      output: nextOutput
    };
  };

  const runExecution = async (action: "run" | "submit") => {
    if (action === "submit" && !supportsSubmit) {
      setVerdict("Error");
      setOutput("Submit is unavailable for this source. Use run mode for local practice.");
      setRuntime("-");
      return;
    }

    const code = codeByLang[language]?.trim();
    if (!code) {
      setVerdict("Error");
      setOutput("Error: submission is empty.");
      setRuntime("-");
      return;
    }

    setVerdict("Running");
    setOutput("Running...");

    let tests: Array<{ input: string; expected?: string; label?: string; hidden?: boolean }> = [];
    if (action === "run") {
      if (runMode === "sample") {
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

      if (runMode === "custom") {
        if (!customInput.trim()) {
          setVerdict("Error");
          setOutput("Error: custom input is empty.");
          setRuntime("-");
          return;
        }
        tests = [{ input: customInput.trim(), label: "Custom" }];
        setTestResults([]);
      }

      if (runMode === "tests") {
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
    } else {
      setTestResults([
        {
          label: "Hidden tests",
          status: "Pending"
        }
      ]);
    }

    const requestStartedAt = performance.now();

    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language,
          code,
          tests,
          mode: action,
          problemId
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
        action === "submit" || runMode !== "custom"
      );

      recordAttempt({
        runAt: new Date().toISOString(),
        language,
        mode: action === "submit" ? "submit" : runMode,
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
        mode: action === "submit" ? "submit" : runMode,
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
    <div className="glass card-sheen rounded-3xl border border-white/15 p-6 shadow-card md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-haze">
            Problem Runner
          </div>
          <h2 className="mt-2 text-2xl font-semibold text-mist">Run your solution</h2>
          <div className="mt-2 text-sm text-haze">{title}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
                language === lang
                  ? "border-electric/40 bg-electric/10 text-electric"
                  : "border-white/20 bg-white/[0.03] text-haze hover:text-mist"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <SplitPane
          storageKey={`algoforge:split:problem-runner:${problemSlug}`}
          left={
            <div className="editor-chrome">
              <div className="editor-command-strip">
                <div className="text-xs uppercase tracking-[0.2em] text-haze">
                  Editor · {language}
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-white/20 px-3 py-1 text-xs text-haze transition hover:border-electric/40 hover:text-mist"
                >
                  Reset template
                </button>
              </div>
              <div className="editor-status-row">
                <span className="editor-status-pill">Cmd/Ctrl + Enter to run</span>
                <span className="editor-status-pill">Auto-save session</span>
                <span className="editor-status-pill">Premium trace surface</span>
              </div>
              <PremiumCodeEditor
                ariaLabel={`${title} ${language} editor`}
                language={language}
                value={codeByLang[language]}
                height={388}
                onChange={(value) =>
                  setCodeByLang((prev) => ({
                    ...prev,
                    [language]: value
                  }))
                }
                onRunShortcut={() => {
                  void runExecution("run");
                }}
              />
            </div>
          }
          right={
            <div className="space-y-4">
              <div className="editor-command-strip">
                <div className="text-xs uppercase tracking-[0.2em] text-haze">Run Mode</div>
                <div className="flex flex-wrap items-center gap-2">
                  {["sample", "custom", "tests"].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setRunMode(mode as RunMode)}
                      className={`rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] transition ${
                        runMode === mode
                          ? "border-electric/40 bg-electric/10 text-electric"
                          : "border-white/20 bg-white/[0.03] text-haze hover:text-mist"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-haze">
                  Input
                </div>
                {runMode === "sample" && sampleCase ? (
                  <pre className="mt-3 whitespace-pre-wrap text-xs text-mist">
                    {sampleCase.input}
                  </pre>
                ) : null}
                {runMode === "custom" ? (
                  <textarea
                    value={customInput}
                    onChange={(event) => setCustomInput(event.target.value)}
                    placeholder="Paste custom input here"
                    className="input-shell mt-3 h-32 w-full p-3 text-xs"
                  />
                ) : null}
                {runMode === "tests" ? (
                  <div className="mt-3 grid gap-2">
                    {samples.map((sample) => (
                      <div
                        key={sample.label}
                        className="rounded-xl border border-white/10 bg-black/30 p-3 text-xs text-mist"
                      >
                        <div className="text-[11px] uppercase tracking-[0.2em] text-haze">
                          {sample.label}
                        </div>
                        <pre className="mt-2 whitespace-pre-wrap">{sample.input}</pre>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between text-xs text-haze">
                  <span className="uppercase tracking-[0.2em]">Output</span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-mist transition-colors">
                    {verdict}
                  </span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap text-xs text-mist">
                  {output}
                </pre>
                <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-haze">
                  Runtime: {runtime}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => runExecution("run")}
                  className="w-full rounded-xl border border-aurora/45 bg-gradient-to-b from-aurora to-electric px-4 py-3 text-sm font-semibold text-ink shadow-glow transition hover:-translate-y-0.5"
                >
                  Run {runMode}
                </button>
                <button
                  type="button"
                  onClick={() => runExecution("submit")}
                  disabled={!supportsSubmit}
                  className="w-full rounded-xl border border-electric/60 px-4 py-3 text-sm font-semibold text-electric transition hover:bg-electric/10 disabled:cursor-not-allowed disabled:border-white/30 disabled:text-white/40"
                >
                  {supportsSubmit ? "Submit" : "Submit unavailable"}
                </button>
              </div>
              <div className="rounded-2xl border border-white/12 bg-black/30 px-4 py-3 text-xs text-haze">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">Cache</div>
                    <div className="mt-1 text-mist">{runnerMeta.cacheStatus}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">Queue wait</div>
                    <div className="mt-1 text-mist">
                      {runnerMeta.queueMs !== null ? `${runnerMeta.queueMs}ms` : "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">
                      Rate budget
                    </div>
                    <div className="mt-1 text-mist">
                      {runnerMeta.rateRemaining !== null && runnerMeta.rateLimit !== null
                        ? `${runnerMeta.rateRemaining}/${runnerMeta.rateLimit}`
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">
                      Reset in
                    </div>
                    <div className="mt-1 text-mist">
                      {runnerMeta.rateResetSec !== null ? `${runnerMeta.rateResetSec}s` : "-"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
      </div>

      <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
        <div className="text-xs uppercase tracking-[0.2em] text-haze">Run tests</div>
        <div className="mt-4 grid gap-3">
          {((testResults.length > 0
            ? testResults
            : samples.map((sample) => ({
              label: sample.label,
              status: "Pending",
              expected: sample.output
            }))) as TestResult[]).map((result, index) => {
            const shouldAnimate = result.status !== "Pending";
            return (
              <div
                key={`${resultAnimationSeed}-${result.label}-${index}`}
                className={`premium-result-row flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs ${
                  shouldAnimate ? "is-animated" : ""
                }`}
                style={shouldAnimate ? { animationDelay: `${index * 45}ms` } : undefined}
              >
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-haze">
                    {result.label}
                  </div>
                  <div className="mt-1 text-mist">
                    {result.expected ? `Expected: ${result.expected}` : result.hidden ? "Hidden assertion" : "No expected output"}
                  </div>
                  {result.diagnostic ? (
                    <div className="mt-1 text-[11px] text-haze">{result.diagnostic}</div>
                  ) : null}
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
                  <span className="text-haze">
                    {result?.timeMs ? `${result.timeMs}ms` : "-"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs uppercase tracking-[0.2em] text-haze">Recent runs</div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-haze/90">
            Stored this session
          </div>
        </div>
        <div className="mt-4 grid gap-3">
          {attempts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-haze">
              No runs yet for this problem.
            </div>
          ) : (
            attempts.map((attempt) => (
              <div
                key={attempt.id}
                className="premium-result-row flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs"
              >
                <div className="text-mist">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-haze">
                    {formatRunTime(attempt.runAt)}
                  </div>
                  <div className="mt-1">
                    {attempt.language} · {attempt.mode === "submit" ? "submit" : `${attempt.mode} run`}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-haze">
                    {attempt.cacheStatus || "BYPASS"} cache
                    {typeof attempt.executionMs === "number" ? ` · exec ${attempt.executionMs}ms` : ""}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-haze">{attempt.runtimeMs}ms</span>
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
