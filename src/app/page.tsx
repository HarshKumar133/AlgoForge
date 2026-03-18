import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { CodeMock } from "@/components/CodeMock";
import { Stat } from "@/components/Stat";
import { Tag } from "@/components/Tag";
import {
  stats,
  paths,
  courses,
  testimonials,
  lessonPlaylists
} from "@/lib/data";

export default function HomePage() {
  const heroLesson = lessonPlaylists[0];

  return (
    <div className="space-y-6 pb-8">
      <section className="page-shell pb-2">
        <div className="page-hero card-sheen overflow-hidden bg-hero-radial px-7 py-10 md:px-10 md:py-12">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-7">
              <Badge label="New cohort starts Feb 12" />
              <h1 className="text-4xl font-semibold leading-tight text-mist md:text-5xl">
                Forge DSA instincts with a <span className="gradient-text">trace-first</span> learning
                platform.
              </h1>
              <p className="max-w-2xl text-lg text-haze">
                AlgoForge blends interactive lessons, problem drills, and live mentorship so you can
                explain solutions in Python, Java, or C++ with confidence.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/paths" label="Explore Paths" variant="primary" size="lg" />
                <Button href="/courses" label="Browse Courses" variant="outline" size="lg" />
              </div>
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-haze/80">
                <span>Python</span>
                <span>Java</span>
                <span>C++</span>
              </div>
            </div>
            <CodeMock language={heroLesson.title} code={heroLesson.codeSample} />
          </div>
        </div>
      </section>

      <section className="page-shell grid gap-6 py-2 md:grid-cols-4">
        {stats.map((stat) => (
          <Stat key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </section>

      <section className="page-shell grid gap-10 py-3 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <Badge label="Interactive Lessons" />
          <h2 className="text-3xl font-semibold text-mist">
            Watch, pause, and rewrite every step without leaving the lesson.
          </h2>
          <p className="text-haze">
            Our DSA player blends video with a live editor and trace controls. Learn by editing code
            inside the lesson, then replay each state change.
          </p>
          <div className="grid gap-4">
            {[
              "Inline hints that explain decisions",
              "Trace mode to replay pointer movement",
              "Instant checks for time complexity"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-haze">
                <span className="h-2 w-2 rounded-full bg-electric" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Button href="/learn/two-pointers-warmup" label="See the Player" variant="outline" />
        </div>
        <div className="glass card-sheen rounded-3xl p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-mist">Lesson: Two Pointers Warmup</h3>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-haze">
              12 min
            </span>
          </div>
          <div className="mt-6 grid gap-4">
            {heroLesson.lessons.map((lesson, index) => (
              <div
                key={lesson}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
                  index === 1
                    ? "border-electric/30 bg-electric/10 text-mist"
                    : "border-white/10 bg-white/5 text-haze"
                }`}
              >
                <span>{lesson}</span>
                <span className="text-xs text-haze/80">{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell space-y-8 py-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge label="Learning Paths" />
            <h2 className="mt-3 text-3xl font-semibold text-mist">Choose a guided route to mastery.</h2>
          </div>
          <Button href="/paths" label="View All Paths" variant="outline" />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {paths.map((path) => (
            <div
              key={path.title}
              className="glass card-sheen rounded-3xl p-6 shadow-card"
            >
              <h3 className="text-xl font-semibold text-mist">{path.title}</h3>
              <p className="mt-3 text-sm text-haze">{path.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {path.focus.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>
              <div className="mt-6 text-xs uppercase tracking-[0.2em] text-haze">
                {path.length}
              </div>
              <div className="mt-2 text-sm text-haze">{path.outcomes}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell space-y-8 py-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge label="Course Library" />
            <h2 className="mt-3 text-3xl font-semibold text-mist">Curated DSA courses built for speed.</h2>
          </div>
          <Button href="/courses" label="Open Catalog" variant="outline" />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {courses.map((course) => (
            <div
              key={course.slug}
              className="glass card-sheen flex flex-col justify-between rounded-3xl p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-haze">
                  <span>{course.level}</span>
                  <span>{course.duration}</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-mist">{course.title}</h3>
                <p className="mt-2 text-sm text-haze">{course.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {course.tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-haze/85">
                  {course.lessons} lessons
                </span>
                <Link href={`/courses/${course.slug}`} className="text-sm font-semibold text-electric hover:text-aurora">
                  View course →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell grid gap-8 py-3 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass card-sheen rounded-3xl p-6 shadow-card">
          <Badge label="Student Voices" />
          <div className="mt-5 space-y-6">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-mist/90">“{item.quote}”</p>
                <div className="mt-3 text-xs uppercase tracking-[0.2em] text-haze">
                  {item.name} · {item.role}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <Badge label="Trace Practice" />
          <h2 className="text-3xl font-semibold text-mist">Learn by doing, not just watching.</h2>
          <p className="text-haze">
            Every lesson ends with a micro-drill and a trace replay. Your editor saves each
            iteration, so you can compare approaches instantly.
          </p>
          <div className="grid gap-4">
            {[
              "Answer explanations tuned for Python, Java, and C++",
              "Hint ladders that keep you moving",
              "Daily warmups built from real interviews"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-haze">
                <span className="h-2 w-2 rounded-full bg-ember" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Button href="/problems" label="Practice Now" variant="primary" />
        </div>
      </section>

      <section className="page-shell py-6">
        <div className="glass card-sheen rounded-3xl p-10 text-center shadow-card">
          <Badge label="Get started" />
          <h2 className="mt-4 text-3xl font-semibold text-mist">Ready to level up your DSA fluency?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-haze">
            Join the next cohort, access 160+ lessons, and practice with mentors who review your
            solutions every week.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/pricing" label="Start Free" variant="primary" />
            <Button href="/community" label="Meet the Community" variant="outline" />
          </div>
        </div>
      </section>
    </div>
  );
}
