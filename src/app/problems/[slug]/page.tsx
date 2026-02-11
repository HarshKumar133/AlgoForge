import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { ProblemRunner } from "@/components/ProblemRunner";
import { problems } from "@/lib/data";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export default async function ProblemDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problem = problems.find((item) => item.slug === slug);

  if (!problem) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-4">
          <Badge label={problem.difficulty} />
          <h1 className="text-4xl font-semibold">{problem.title}</h1>
          <p className="max-w-2xl text-white/70">{problem.summary}</p>
          <div className="flex flex-wrap gap-2">
            <Tag label={problem.tag} />
            <Tag label={problem.time} />
          </div>
        </div>
        <div className="flex gap-3">
          <Button href="/problems" label="Back to problems" variant="outline" />
          <Button href="/pricing" label="Unlock Pro" variant="primary" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-3xl p-6 shadow-card">
          <h2 className="text-2xl font-semibold">Problem</h2>
          <p className="mt-4 text-sm text-white/70">{problem.statement}</p>

          <div className="mt-6 space-y-4 text-sm text-white/70">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50">Input</div>
              <p className="mt-2">{problem.inputFormat}</p>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50">Output</div>
              <p className="mt-2">{problem.outputFormat}</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="text-xs uppercase tracking-[0.2em] text-white/50">Constraints</div>
            <ul className="mt-3 grid gap-2 text-sm text-white/70">
              {problem.constraints.map((constraint) => (
                <li key={constraint} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
                  {constraint}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-3xl p-6 shadow-card">
            <h3 className="text-lg font-semibold">Sample I/O</h3>
            <div className="mt-4 grid gap-4 text-xs text-white/80">
              {problem.samples.map((sample) => (
                <div key={sample.label} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                    {sample.label}
                  </div>
                  <div className="mt-3 grid gap-3">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Input
                      </div>
                      <pre className="mt-2 whitespace-pre-wrap">{sample.input}</pre>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Output
                      </div>
                      <pre className="mt-2 whitespace-pre-wrap">{sample.output}</pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/community"
            className="glass card-sheen block rounded-3xl p-6 text-sm text-white/70"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-white/50">Need help?</div>
            <p className="mt-3 text-white/80">
              Join the live study pod to solve this with a mentor.
            </p>
          </Link>
        </div>
      </div>

      <ProblemRunner
        key={problem.slug}
        title={problem.title}
        problemSlug={problem.slug}
        samples={problem.samples}
        starterCode={problem.starterCode}
      />
    </div>
  );
}
