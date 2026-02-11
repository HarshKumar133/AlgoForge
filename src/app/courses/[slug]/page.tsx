import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { courses, courseDetails } from "@/lib/data";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  const detail = course ? courseDetails[course.slug as keyof typeof courseDetails] : null;

  if (!course || !detail) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-4">
          <Badge label={course.level} />
          <h1 className="text-4xl font-semibold">{course.title}</h1>
          <p className="max-w-2xl text-white/70">{detail.headline}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {detail.focus.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
        <div className="glass rounded-3xl p-6 text-sm text-white/70">
          <div className="text-xs uppercase tracking-[0.2em] text-white/50">Course stats</div>
          <div className="mt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-6">
              <span>Lessons</span>
              <span className="text-white">{course.lessons}</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>Total time</span>
              <span className="text-white">{course.duration}</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>Instructor</span>
              <span className="text-white">{detail.instructor}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-3xl p-6 shadow-card">
          <h2 className="text-2xl font-semibold">What you will cover</h2>
          <div className="mt-5 grid gap-4">
            {detail.modules.map((module, index) => (
              <div
                key={module}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
              >
                <span>{module}</span>
                <span className="text-xs text-white/50">Module {index + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass rounded-3xl p-6 shadow-card">
            <h3 className="text-lg font-semibold">How this course works</h3>
            <p className="mt-3 text-sm text-white/70">
              Every lesson includes a traceable editor, guided hints, and a problem drill aligned
              with real interview prompts.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button href="/learn/two-pointers-warmup" label="Start Lesson" variant="primary" />
              <Button href="/paths" label="Back to Paths" variant="outline" />
            </div>
          </div>
          <Link
            href="/pricing"
            className="glass card-sheen block rounded-3xl p-6 text-sm text-white/70"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-white/50">Upgrade</div>
            <p className="mt-3 text-white/80">
              Unlock mock interviews, certificates, and mentor reviews with Pro.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
