"use client";

import { useEffect, useMemo, useState } from "react";

const LANGUAGES = ["Python", "Java", "C++"] as const;

type Language = (typeof LANGUAGES)[number];

type ProblemRunnerProps = {
  title: string;
  sampleInput: string;
  sampleOutput: string;
};

type RunMode = "sample" | "custom";

type Verdict = "Ready" | "Running" | "Accepted" | "Pending" | "Error";

const buildTemplates = (title: string) => ({
  Python: `# ${title}
import sys


def solve(data):
    # TODO: implement solution
    return ""


def main():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    result = solve(data)
    sys.stdout.write(str(result))


if __name__ == "__main__":
    main()
`,
  Java: `// ${title}
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner(System.in);
        List<Long> data = new ArrayList<>();
        while (fs.hasNext()) {
            data.add(fs.nextLong());
        }
        if (data.isEmpty()) return;
        String result = solve(data);
        System.out.print(result);
    }

    static String solve(List<Long> data) {
        // TODO: implement solution
        return "";
    }

    static class FastScanner {
        private final InputStream in;
        private final byte[] buffer = new byte[1 << 16];
        private int ptr = 0, len = 0;

        FastScanner(InputStream in) {
            this.in = in;
        }

        boolean hasNext() throws IOException {
            skipWhitespace();
            return ptr < len || in.available() > 0;
        }

        String next() throws IOException {
            StringBuilder sb = new StringBuilder();
            int c;
            while ((c = read()) != -1 && !Character.isWhitespace(c)) {
                sb.append((char) c);
            }
            return sb.toString();
        }

        long nextLong() throws IOException {
            return Long.parseLong(next());
        }

        private void skipWhitespace() throws IOException {
            int c;
            while ((c = read()) != -1 && Character.isWhitespace(c)) {
                // skip
            }
            if (c != -1) {
                ptr--;
            }
        }

        private int read() throws IOException {
            if (ptr >= len) {
                len = in.read(buffer);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buffer[ptr++];
        }
    }
}
`,
  "C++": `// ${title}
#include <bits/stdc++.h>
using namespace std;

string solve(vector<long long>& data) {
    // TODO: implement solution
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<long long> data;
    long long x;
    while (cin >> x) {
        data.push_back(x);
    }
    if (data.empty()) return 0;
    cout << solve(data);
    return 0;
}
`
});

export function ProblemRunner({
  title,
  sampleInput,
  sampleOutput
}: ProblemRunnerProps) {
  const templates = useMemo(() => buildTemplates(title), [title]);
  const [language, setLanguage] = useState<Language>("Python");
  const [codeByLang, setCodeByLang] = useState<Record<Language, string>>(
    templates
  );
  const [runMode, setRunMode] = useState<RunMode>("sample");
  const [customInput, setCustomInput] = useState<string>("");
  const [output, setOutput] = useState<string>(sampleOutput);
  const [verdict, setVerdict] = useState<Verdict>("Ready");
  const [runtime, setRuntime] = useState<string>("-");

  useEffect(() => {
    setCodeByLang(templates);
    setLanguage("Python");
    setRunMode("sample");
    setCustomInput("");
    setOutput(sampleOutput);
    setVerdict("Ready");
    setRuntime("-");
  }, [templates, sampleOutput]);

  const handleRun = () => {
    setVerdict("Running");
    setOutput("Running...");
    const start = Date.now();

    window.setTimeout(() => {
      const code = codeByLang[language].trim();
      if (!code) {
        setVerdict("Error");
        setOutput("Error: submission is empty.");
        setRuntime("-");
        return;
      }

      if (runMode === "sample") {
        setOutput(sampleOutput);
        setVerdict("Accepted");
        setRuntime(`${Date.now() - start}ms`);
        return;
      }

      const custom = customInput.trim();
      if (!custom) {
        setVerdict("Error");
        setOutput("Error: custom input is empty.");
        setRuntime("-");
        return;
      }

      setVerdict("Pending");
      setRuntime(`${Date.now() - start}ms`);
      setOutput(
        "Mock runner: custom input execution will be enabled after backend integration."
      );
    }, 650);
  };

  const handleReset = () => {
    setCodeByLang((prev) => ({
      ...prev,
      [language]: templates[language]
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
            <span className="rounded-full bg-white/10 px-3 py-1">Lint hints</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Complexity guide</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {["sample", "custom"].map((mode) => (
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
                {mode} input
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-white/50">
              Input
            </div>
            {runMode === "sample" ? (
              <pre className="mt-3 whitespace-pre-wrap text-xs text-white/80">
                {sampleInput}
              </pre>
            ) : (
              <textarea
                value={customInput}
                onChange={(event) => setCustomInput(event.target.value)}
                placeholder="Paste custom input here"
                className="mt-3 h-32 w-full rounded-xl border border-white/10 bg-black/40 p-3 text-xs text-white/80 outline-none focus:border-electric/60"
              />
            )}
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
            onClick={handleRun}
            className="w-full rounded-full bg-electric px-4 py-3 text-sm font-semibold text-ink shadow-glow transition hover:shadow-lg hover:shadow-electric/40"
          >
            Run {runMode}
          </button>
        </div>
      </div>
    </div>
  );
}
