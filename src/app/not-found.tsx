import Link from "next/link";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="page-shell max-w-3xl py-20 text-center">
      <div className="page-hero card-sheen px-8 py-12">
        <div className="text-sm uppercase tracking-[0.3em] text-haze">404</div>
        <h1 className="mt-4 text-4xl font-semibold text-mist">This lesson is still forging.</h1>
        <p className="mt-4 text-haze">
          The page you requested does not exist yet. Try a course or head back to the dashboard.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/courses" label="Browse Courses" variant="primary" />
          <Link href="/" className="text-sm text-haze hover:text-mist">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
