import Link from "next/link";
import { Button } from "@/components/Button";

const navItems = [
  { label: "Paths", href: "/paths" },
  { label: "Courses", href: "/courses" },
  { label: "Problems", href: "/problems" },
  { label: "Studio", href: "/studio?role=teacher" },
  { label: "Pricing", href: "/pricing" },
  { label: "Community", href: "/community" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric text-ink">
            AF
          </span>
          <span className="font-display">AlgoForge</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-white/60 hover:text-white">
            Dashboard
          </Link>
          <Button href="/pricing" label="Start Free" variant="primary" size="sm" />
        </div>
      </div>
    </header>
  );
}
