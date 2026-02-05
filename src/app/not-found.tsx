import Link from "next/link";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center">
      <div className="text-sm uppercase tracking-[0.3em] text-white/50">404</div>
      <h1 className="mt-4 text-4xl font-semibold">This lesson is still forging.</h1>
      <p className="mt-4 text-white/70">
        The page you requested does not exist yet. Try a course or head back to the dashboard.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href="/courses" label="Browse Courses" variant="primary" />
        <Link href="/" className="text-sm text-white/60 hover:text-white">
          Back to home
        </Link>
      </div>
    </div>
  );
}
