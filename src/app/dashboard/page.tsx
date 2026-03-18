import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { events } from "@/lib/data";
import { getProblemCatalogPage } from "@/lib/catalog/service";

export default async function DashboardPage() {
  const recommended = await getProblemCatalogPage({ limit: 2, source: "internal" });

  return (
    <div className="page-shell space-y-8">
      <div className="page-hero card-sheen flex flex-wrap items-center justify-between gap-6 px-7 py-8 md:px-8">
        <div className="space-y-4">
          <Badge label="Dashboard" />
          <h1 className="text-4xl font-semibold text-mist">Welcome back, Ada.</h1>
          <p className="max-w-2xl text-haze">
            Continue your DSA streak and review the latest mentor notes.
          </p>
        </div>
        <Button href="/learn/two-pointers-warmup" label="Resume Lesson" variant="primary" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass card-sheen rounded-3xl p-6 shadow-card">
          <h2 className="text-2xl font-semibold text-mist">Progress Overview</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              { label: "Lessons completed", value: "42" },
              { label: "Problems solved", value: "68" },
              { label: "Weekly streak", value: "5 days" }
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
              >
                <div className="text-2xl font-semibold text-mist">{item.value}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-haze">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-transparent px-5 py-4 text-sm text-haze">
            Your next milestone: Finish the Graph Navigation course to unlock the Advanced Algorithms
            path.
          </div>
        </div>

        <div className="glass card-sheen rounded-3xl p-6 shadow-card">
          <h3 className="text-lg font-semibold text-mist">Upcoming live sessions</h3>
          <div className="mt-4 grid gap-3">
            {events.map((event) => (
              <div
                key={event.title}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
              >
                <div className="text-xs uppercase tracking-[0.2em] text-haze">
                  {event.date}
                </div>
                <div className="mt-1 text-mist">{event.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass card-sheen rounded-3xl p-6 shadow-card">
        <h2 className="text-2xl font-semibold text-mist">Recommended drills</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {recommended.items.map((problem) => (
            <div
              key={problem.id}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm transition hover:border-electric/40"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-haze">
                {problem.difficulty}
              </div>
              <div className="mt-2 text-lg font-semibold text-mist">{problem.title}</div>
              <p className="mt-2 text-haze">
                Focus: {problem.topic} · Estimated {problem.timeEstimateMin} min
              </p>
              <Link href={`/problems/${problem.slug}`} className="mt-3 inline-flex font-semibold text-electric hover:text-aurora">
                Open runner →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
