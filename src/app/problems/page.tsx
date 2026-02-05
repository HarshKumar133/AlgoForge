import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { problems } from "@/lib/data";

export default function ProblemsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-4">
          <Badge label="Problem Bank" />
          <h1 className="text-4xl font-semibold">Daily drills built from real interviews.</h1>
          <p className="max-w-2xl text-white/70">
            Each problem includes multi-language solutions, trace replays, and structured hints.
          </p>
        </div>
        <Button href="/pricing" label="Unlock All" variant="primary" />
      </div>
      <div className="grid gap-4">
        {problems.map((problem, index) => (
          <div
            key={problem.title}
            className="glass card-sheen flex flex-wrap items-center justify-between gap-4 rounded-3xl px-6 py-4 shadow-card"
          >
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50">
                Problem {index + 1}
              </div>
              <h2 className="mt-2 text-2xl font-semibold">{problem.title}</h2>
              <p className="mt-2 text-sm text-white/70">{problem.summary}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-white/60">
                <span className="rounded-full bg-white/10 px-3 py-1">{problem.tag}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">{problem.time}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70">
                {problem.difficulty}
              </span>
              <Link href={`/problems/${problem.slug}`} className="text-sm text-electric">
                Open runner →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
