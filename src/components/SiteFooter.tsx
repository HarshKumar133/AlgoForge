import Link from "next/link";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Learning Paths", href: "/paths" },
      { label: "Course Catalog", href: "/courses" },
      { label: "Problem Bank", href: "/problems" },
      { label: "Pricing", href: "/pricing" }
    ]
  },
  {
    title: "Community",
    links: [
      { label: "Study Groups", href: "/community" },
      { label: "Mentor Hours", href: "/community" },
      { label: "Events", href: "/community" },
      { label: "Success Stories", href: "/community" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About AlgoForge", href: "/" },
      { label: "Careers", href: "/" },
      { label: "Press", href: "/" },
      { label: "Contact", href: "/" }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-footer-glow">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric text-ink">
              AF
            </span>
            <span className="font-display">AlgoForge</span>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Interactive DSA training built for engineers who want clarity, speed, and confidence in
            interviews.
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-white/40">
            Learn. Trace. Master.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h4 className="text-sm font-semibold text-white">{column.title}</h4>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              {column.links.map((link) => (
                <Link key={link.label} href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        2026 AlgoForge. All rights reserved.
      </div>
    </footer>
  );
}
