import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { lessonPlaylists } from "@/lib/data";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return lessonPlaylists.map((playlist) => ({ slug: playlist.slug }));
}

export default async function LessonPlayerPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const playlist = lessonPlaylists.find((item) => item.slug === slug);

  if (!playlist) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge label="Lesson Player" />
          <h1 className="mt-3 text-3xl font-semibold">{playlist.title}</h1>
          <p className="mt-2 text-sm text-white/70">
            Watch, pause, edit, and trace each step before moving to the next problem.
          </p>
        </div>
        <div className="flex gap-3">
          <Button href="/problems" label="Practice" variant="outline" />
          <Button href="/pricing" label="Upgrade" variant="primary" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.4fr_0.9fr]">
        <div className="glass rounded-3xl p-5 shadow-card">
          <div className="text-xs uppercase tracking-[0.2em] text-white/50">Playlist</div>
          <div className="mt-4 grid gap-3">
            {playlist.lessons.map((lesson, index) => (
              <div
                key={lesson}
                className={`rounded-2xl border border-white/10 px-4 py-3 text-sm ${
                  index === 1 ? "bg-white/10" : "bg-white/5"
                }`}
              >
                <div className="text-xs text-white/50">Lesson {index + 1}</div>
                <div className="mt-1 text-white/80">{lesson}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-3xl p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Interactive Video</h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">8:42</span>
            </div>
            <div className="mt-5 flex h-56 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-white/5">
              <div className="flex flex-col items-center gap-3 text-white/70">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30">
                  ▶
                </div>
                <span className="text-xs uppercase tracking-[0.2em]">Trace-ready video</span>
              </div>
            </div>
            <div className="mt-5 grid gap-3 text-sm text-white/70">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                You will learn how pointer decisions change the window boundaries and how to narrate
                them in interviews.
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                Pause at checkpoints to rewrite the logic and replay transitions.
              </div>
            </div>
          </div>
          <div className="glass rounded-3xl p-6 shadow-card">
            <h3 className="text-lg font-semibold">Trace Timeline</h3>
            <div className="mt-4 grid gap-3">
              {[
                "Initialize pointers",
                "Evaluate pair sum",
                "Update best",
                "Move smaller pointer"
              ].map((step, index) => (
                <div
                  key={step}
                  className={`flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-sm ${
                    index === 2 ? "bg-white/10" : "bg-white/5"
                  }`}
                >
                  <span>{step}</span>
                  <span className="text-xs text-white/50">Step {index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Editor</h2>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Python</span>
          </div>
          <pre className="mt-4 h-[360px] overflow-auto rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-white/80">
            <code>{playlist.codeSample}</code>
          </pre>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/60">
            <span className="rounded-full bg-white/10 px-3 py-1">Auto-save</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Hint ladder</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Complexity check</span>
          </div>
          <div className="mt-5 grid gap-3">
            <Button href="/problems" label="Try the drill" variant="primary" />
            <Button href="/courses" label="Back to courses" variant="outline" />
          </div>
        </div>
      </div>
    </div>
  );
}
