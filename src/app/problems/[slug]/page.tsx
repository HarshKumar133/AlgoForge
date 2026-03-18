import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ProblemRunner } from "@/components/ProblemRunner";
import { Tag } from "@/components/Tag";
import { getProblemBySlug } from "@/lib/catalog/service";

export const revalidate = 300;
export const dynamicParams = true;

function formatSourceLabel(source: string) {
  if (source === "codeforces") return "Codeforces";
  if (source === "leetcode") return "LeetCode";
  if (source === "gfg") return "GeeksforGeeks";
  if (source === "codechef") return "CodeChef";
  return "AlgoForge";
}

export default async function ProblemDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problem = await getProblemBySlug(slug);

  if (!problem) {
    notFound();
  }

  const samples = problem.visibleTests.map((test) => ({
    label: test.label,
    input: test.input,
    output: test.expected
  }));
  const canSubmit = problem.hiddenTests.length > 0 || problem.visibleTests.length > 0;
  const isEmbedded = problem.sourcePolicy === "embedded";

  return (
    <div className="page-shell space-y-8">
      <div className="page-hero card-sheen flex flex-wrap items-center justify-between gap-6 px-7 py-8 md:px-8">
        <div className="space-y-4">
          <Badge label={problem.difficulty} />
          <h1 className="text-4xl font-semibold text-mist">{problem.title}</h1>
          <p className="max-w-2xl text-haze">{problem.summary}</p>
          <div className="flex flex-wrap gap-2">
            <Tag label={problem.topic} />
            <Tag label={`Source: ${formatSourceLabel(problem.source)}`} />
            <Tag label={`~${problem.timeEstimateMin} min`} />
          </div>
        </div>
        <div className="flex gap-3">
          <Button href="/problems" label="Back to problems" variant="outline" />
          <Button href="/pricing" label="Unlock Pro" variant="primary" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass card-sheen rounded-3xl p-6 shadow-card">
          <h2 className="text-2xl font-semibold text-mist">Problem</h2>
          {isEmbedded ? (
            <p className="mt-4 text-sm text-haze">{problem.statement || problem.summary}</p>
          ) : (
            <div className="mt-4 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-haze">
              <p>
                This question is provided as a linked source entry. Open the original statement on{" "}
                {formatSourceLabel(problem.source)} for full details.
              </p>
              <Link
                href={problem.canonicalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-electric/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-electric transition hover:bg-electric/10"
              >
                Open source statement
              </Link>
            </div>
          )}

          {isEmbedded ? (
            <div className="mt-6 space-y-4 text-sm text-haze">
              {problem.inputFormat ? (
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-haze">Input</div>
                  <p className="mt-2">{problem.inputFormat}</p>
                </div>
              ) : null}
              {problem.outputFormat ? (
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-haze">Output</div>
                  <p className="mt-2">{problem.outputFormat}</p>
                </div>
              ) : null}
            </div>
          ) : null}

          {problem.constraints && problem.constraints.length > 0 ? (
            <div className="mt-6">
              <div className="text-xs uppercase tracking-[0.2em] text-haze">Constraints</div>
              <ul className="mt-3 grid gap-2 text-sm text-haze">
                {problem.constraints.map((constraint) => (
                  <li key={constraint} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
                    {constraint}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="glass card-sheen rounded-3xl p-6 shadow-card">
            <h3 className="text-lg font-semibold text-mist">Sample I/O</h3>
            {samples.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-haze">
                No bundled sample tests for this source. Use custom run mode in the editor below.
              </div>
            ) : (
              <div className="mt-4 grid gap-4 text-xs text-mist/95">
                {samples.map((sample) => (
                  <div key={sample.label} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <div className="text-[11px] uppercase tracking-[0.2em] text-haze">
                      {sample.label}
                    </div>
                    <div className="mt-3 grid gap-3">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-haze">
                          Input
                        </div>
                        <pre className="mt-2 whitespace-pre-wrap">{sample.input}</pre>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-haze">
                          Output
                        </div>
                        <pre className="mt-2 whitespace-pre-wrap">{sample.output}</pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link href="/community" className="glass card-sheen block rounded-3xl p-6 text-sm text-haze">
            <div className="text-xs uppercase tracking-[0.2em] text-haze">Need help?</div>
            <p className="mt-3 text-mist">Join the live study pod to solve this with a mentor.</p>
          </Link>
        </div>
      </div>

      <ProblemRunner
        key={problem.id}
        title={problem.title}
        problemSlug={problem.slug}
        problemId={problem.id}
        samples={samples}
        starterCode={problem.starterCode}
        supportsSubmit={canSubmit}
      />
    </div>
  );
}
