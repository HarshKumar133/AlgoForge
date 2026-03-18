import { execFile } from "child_process";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const DEFAULT_TIMEOUT_MS = 5000;
const DEFAULT_MAX_OUTPUT = 20000;

export type RunnerLanguage = "Python" | "Java" | "C++";

export type RunnerTest = {
  input: string;
  expected?: string;
  label?: string;
};

export type RunnerResult = {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timeMs: number;
  timedOut?: boolean;
  signal?: string | null;
};

const DEFAULT_IMAGES: Record<RunnerLanguage, string> = {
  Python: "python:3.11-alpine",
  Java: "eclipse-temurin:17-jdk",
  "C++": "gcc:13"
};

const SOURCE_FILES: Record<RunnerLanguage, string> = {
  Python: "Main.py",
  Java: "Main.java",
  "C++": "main.cpp"
};

function getDockerImage(language: RunnerLanguage) {
  const override = process.env[
    language === "Python"
      ? "RUNNER_IMAGE_PYTHON"
      : language === "Java"
        ? "RUNNER_IMAGE_JAVA"
        : "RUNNER_IMAGE_CPP"
  ];
  return override || DEFAULT_IMAGES[language];
}

function getRunCommand(language: RunnerLanguage) {
  if (language === "Python") {
    return "python3 Main.py < input.txt";
  }
  if (language === "Java") {
    return "javac Main.java && java Main < input.txt";
  }
  return "g++ -O2 -std=c++17 main.cpp -o main && ./main < input.txt";
}

function clampOutput(text: string) {
  const limit = Number(process.env.RUNNER_MAX_OUTPUT || DEFAULT_MAX_OUTPUT);
  if (text.length <= limit) return text;
  return `${text.slice(0, limit)}\n[output truncated]`;
}

async function runSingle({
  language,
  code,
  input,
  timeoutMs
}: {
  language: RunnerLanguage;
  code: string;
  input: string;
  timeoutMs: number;
}): Promise<RunnerResult> {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "algoforge-run-"));
  const sourceFile = SOURCE_FILES[language];
  const image = getDockerImage(language);
  const command = getRunCommand(language);

  try {
    await fs.writeFile(path.join(tempDir, sourceFile), code, "utf8");
    await fs.writeFile(path.join(tempDir, "input.txt"), input, "utf8");

    const args = [
      "run",
      "--rm",
      "-i",
      "--network=none",
      "--cpus",
      "1",
      "--memory",
      "512m",
      "--pids-limit",
      "256",
      "-v",
      `${tempDir}:/workspace`,
      "-w",
      "/workspace",
      image,
      "sh",
      "-lc",
      command
    ];

    const start = Date.now();
    const { stdout, stderr } = await execFileAsync("docker", args, {
      timeout: timeoutMs,
      maxBuffer: Number(process.env.RUNNER_MAX_OUTPUT || DEFAULT_MAX_OUTPUT),
      env: process.env
    });

    return {
      stdout: clampOutput(stdout ?? ""),
      stderr: clampOutput(stderr ?? ""),
      exitCode: 0,
      timeMs: Date.now() - start
    };
  } catch (error) {
    const err = error as {
      stdout?: string;
      stderr?: string;
      code?: number | null;
      signal?: string;
      message?: string;
      killed?: boolean;
    };
    return {
      stdout: clampOutput(err.stdout ?? ""),
      stderr: clampOutput(err.stderr ?? err.message ?? "Runner error"),
      exitCode: err.code ?? null,
      timeMs: timeoutMs,
      timedOut: Boolean(err.killed || err.signal === "SIGTERM"),
      signal: err.signal ?? null
    };
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}

export async function runTestsInDocker({
  language,
  code,
  tests
}: {
  language: RunnerLanguage;
  code: string;
  tests: RunnerTest[];
}): Promise<RunnerResult[]> {
  const timeoutMs = Number(process.env.RUNNER_TIMEOUT_MS || DEFAULT_TIMEOUT_MS);
  const results: RunnerResult[] = [];

  for (const test of tests) {
    const result = await runSingle({
      language,
      code,
      input: test.input,
      timeoutMs
    });
    results.push(result);
  }

  return results;
}
