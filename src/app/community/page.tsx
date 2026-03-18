import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { communityHighlights, events } from "@/lib/data";

export default function CommunityPage() {
  return (
    <div className="page-shell space-y-8">
      <div className="page-hero card-sheen flex flex-wrap items-end justify-between gap-6 px-7 py-8 md:px-8">
        <div className="space-y-4">
          <Badge label="Community" />
          <h1 className="text-4xl font-semibold text-mist">Learn faster with people in your corner.</h1>
          <p className="max-w-2xl text-haze">
            Join live study rooms, mentor office hours, and weekly interview practice.
          </p>
        </div>
        <Button href="/pricing" label="Join the Cohort" variant="primary" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {communityHighlights.map((item) => (
          <div
            key={item.title}
            className="glass card-sheen rounded-3xl p-6 shadow-card transition hover:-translate-y-0.5"
          >
            <h2 className="text-2xl font-semibold text-mist">{item.title}</h2>
            <p className="mt-3 text-sm text-haze">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="glass card-sheen rounded-3xl p-6 shadow-card">
        <h2 className="text-2xl font-semibold text-mist">Upcoming events</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {events.map((event) => (
            <div
              key={event.title}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-haze">
                {event.date}
              </div>
              <div className="mt-2 text-lg font-semibold text-mist">{event.title}</div>
              <p className="mt-2 text-haze">{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
