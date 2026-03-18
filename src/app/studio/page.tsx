import Link from "next/link";
import { Badge } from "@/components/Badge";
import { TeacherStudio } from "@/components/TeacherStudio";
import { isTeacherRole } from "@/lib/role";

export const revalidate = 0;

export default async function StudioPage({
  searchParams
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;
  const teacherMode = isTeacherRole(role);

  if (!teacherMode) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-6 py-14">
        <Badge label="Teacher Studio" />
        <h1 className="text-3xl font-semibold">Teacher mode is simulated via role flag.</h1>
        <p className="text-sm text-white/70">
          Login is intentionally out of scope right now. Use the teacher role simulation to continue authoring.
        </p>
        <Link
          href="/studio?role=teacher"
          className="inline-flex rounded-full border border-electric/60 px-4 py-2 text-sm font-semibold text-electric transition hover:bg-electric/10"
        >
          Enter teacher mode
        </Link>
      </div>
    );
  }

  return <TeacherStudio />;
}
