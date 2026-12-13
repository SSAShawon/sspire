import Link from "next/link";
import { ChevronRight } from "lucide-react";
import HomeLink from "@/components/ui/HomeLink";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
  badgeTone?: "cyan" | "violet";
  actions?: React.ReactNode;
}

export default function PageHeader({
  eyebrow,
  titlePrefix,
  titleAccent,
  description,
  breadcrumbs,
  badge,
  badgeTone = "cyan",
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border-blue/70 bg-[radial-gradient(ellipse_at_15%_0%,rgba(99,229,255,0.08),transparent_36%),linear-gradient(180deg,rgba(17,27,45,0.9),rgba(8,13,24,0.9))] px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12 lg:px-12 lg:pb-20 lg:pt-14">
      <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-neon-violet/[0.04] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs text-steel-gray"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {crumb.href === "/" ? (
                  <HomeLink className="rounded-sm transition-colors hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan">
                    {crumb.label}
                  </HomeLink>
                ) : crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="rounded-sm transition-colors hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-white">
                    {crumb.label}
                  </span>
                )}
                {idx < breadcrumbs.length - 1 && (
                  <ChevronRight size={13} className="text-steel-gray/45" />
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="h-px w-8 bg-electric-cyan" />
              <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
                {eyebrow}
              </span>
              {badge && (
                <span
                  className={`rounded-full border px-3 py-1 text-[9px] font-bold tracking-[0.12em] sm:text-[10px] ${
                    badgeTone === "violet"
                      ? "border-neon-violet/25 bg-neon-violet/[0.08] text-neon-violet"
                      : "border-electric-cyan/25 bg-electric-cyan/[0.07] text-electric-cyan"
                  }`}
                >
                  {badge}
                </span>
              )}
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
              {titlePrefix}{" "}
              <span className="text-electric-cyan">{titleAccent}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-steel-gray sm:text-base sm:leading-8">
              {description}
            </p>
          </div>

          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
