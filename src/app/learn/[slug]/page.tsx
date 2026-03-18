import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { InteractiveLessonPlayer } from "@/components/InteractiveLessonPlayer";
import { getLessonBySlug } from "@/lib/lessons";

export const revalidate = 60;
export const dynamicParams = true;

export default async function LessonPlayerPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge label="Lesson Player" />
          <h1 className="mt-3 text-3xl font-semibold">{lesson.title}</h1>
          <p className="mt-2 max-w-3xl text-sm text-white/70">
            Scrimba-style workflow: pause the video, edit code directly at checkpoint timestamps, then run or submit.
          </p>
        </div>
        <div className="flex gap-3">
          <Button href="/problems" label="Practice Catalog" variant="outline" />
          <Button href="/studio?role=teacher" label="Teacher Studio" variant="primary" />
        </div>
      </div>

      <InteractiveLessonPlayer lesson={lesson} />
    </div>
  );
}
