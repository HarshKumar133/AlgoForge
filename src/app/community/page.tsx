import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { communityHighlights, events } from "@/lib/data";

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-4">
          <Badge label="Community" />
          <h1 className="text-4xl font-semibold">Learn faster with people in your corner.</h1>
          <p className="max-w-2xl text-white/70">
            Join live study rooms, mentor office hours, and weekly interview practice.
          </p>
        </div>
        <Button href="/pricing" label="Join the Cohort" variant="primary" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {communityHighlights.map((item) => (
          <div
            key={item.title}
            className="glass card-sheen rounded-3xl p-6 shadow-card"
          >
            <h2 className="text-2xl font-semibold">{item.title}</h2>
            <p className="mt-3 text-sm text-white/70">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-3xl p-6 shadow-card">
        <h2 className="text-2xl font-semibold">Upcoming events</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {events.map((event) => (
            <div
              key={event.title}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-white/50">
                {event.date}
              </div>
              <div className="mt-2 text-lg font-semibold text-white">{event.title}</div>
              <p className="mt-2 text-white/70">{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
