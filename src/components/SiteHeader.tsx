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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/75 supports-[backdrop-filter]:backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-aurora/40 bg-gradient-to-br from-aurora to-electric text-ink shadow-glow">
            AF
          </span>
          <span className="font-display text-mist">AlgoForge</span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm text-haze md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-mist"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-sm text-haze transition hover:border-electric/35 hover:text-mist"
          >
            Dashboard
          </Link>
          <Button href="/pricing" label="Start Free" variant="primary" size="sm" />
        </div>
      </div>
    </header>
  );
}
