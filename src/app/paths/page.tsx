import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { paths } from "@/lib/data";

export default function PathsPage() {
  return (
    <div className="page-shell space-y-8">
      <div className="page-hero card-sheen flex flex-wrap items-end justify-between gap-6 px-7 py-8 md:px-8">
        <div className="space-y-4">
          <Badge label="Learning Paths" />
          <h1 className="text-4xl font-semibold text-mist">Guided DSA programs for every stage.</h1>
          <p className="max-w-2xl text-haze">
            Each path blends lessons, drills, and live practice to make Python, Java, and C++ feel
            intuitive in interviews.
          </p>
        </div>
        <Button href="/pricing" label="Join a Cohort" variant="primary" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {paths.map((path) => (
          <div
            key={path.title}
            className="glass card-sheen flex flex-col justify-between rounded-3xl p-6 shadow-card transition hover:-translate-y-0.5"
          >
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-haze">{path.length}</div>
              <h2 className="mt-4 text-2xl font-semibold text-mist">{path.title}</h2>
              <p className="mt-3 text-sm text-haze">{path.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {path.focus.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-haze">
              {path.outcomes}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
