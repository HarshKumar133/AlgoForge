import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Tag } from "@/components/Tag";
import { courses } from "@/lib/data";

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-14">
      <div className="space-y-4">
        <Badge label="Course Catalog" />
        <h1 className="text-4xl font-semibold">Focused courses for every DSA theme.</h1>
        <p className="max-w-2xl text-white/70">
          Each course combines interactive lessons, drills, and Python/Java/C++ walkthroughs.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {courses.map((course) => (
          <div
            key={course.slug}
            className="glass card-sheen flex flex-col justify-between rounded-3xl p-6 shadow-card"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-white/50">
                <span>{course.level}</span>
                <span>{course.duration}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold">{course.title}</h2>
              <p className="mt-3 text-sm text-white/70">{course.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                {course.lessons} lessons
              </span>
              <Link href={`/courses/${course.slug}`} className="text-sm text-electric">
                View course →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
