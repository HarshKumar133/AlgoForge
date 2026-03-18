import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Tag } from "@/components/Tag";
import { courses } from "@/lib/data";

export default function CoursesPage() {
  return (
    <div className="page-shell space-y-8">
      <div className="page-hero card-sheen space-y-4 px-7 py-8 md:px-8">
        <Badge label="Course Catalog" />
        <h1 className="text-4xl font-semibold text-mist">Focused courses for every DSA theme.</h1>
        <p className="max-w-2xl text-haze">
          Each course combines interactive lessons, drills, and Python/Java/C++ walkthroughs.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {courses.map((course) => (
          <div
            key={course.slug}
            className="glass card-sheen flex flex-col justify-between rounded-3xl p-6 shadow-card transition hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-haze">
                <span>{course.level}</span>
                <span>{course.duration}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-mist">{course.title}</h2>
              <p className="mt-3 text-sm text-haze">{course.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-haze/80">
                {course.lessons} lessons
              </span>
              <Link href={`/courses/${course.slug}`} className="text-sm font-semibold text-electric hover:text-aurora">
                View course →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
