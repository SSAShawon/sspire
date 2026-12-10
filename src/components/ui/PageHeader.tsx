import Link from "next/link";
import { ChevronRight } from "lucide-react";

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
    <section className="relative overflow-hidden border-b border-border-blue/70 bg-deep-space/50 px-5 pb-14 pt-12 sm:px-8 lg:px-12 lg:pb-16 lg:pt-16">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-electric-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-neon-violet/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-steel-gray"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-electric-cyan"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-white">{crumb.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && (
                  <ChevronRight size={13} className="text-steel-gray/50" />
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="h-px w-9 bg-electric-cyan" />
              <span className="text-xs font-bold tracking-[0.28em] text-electric-cyan">
                {eyebrow}
              </span>
              {badge && (
                <span
                  className={`rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider ${
                    badgeTone === "violet"
                      ? "border-neon-violet/30 bg-neon-violet/10 text-neon-violet"
                      : "border-electric-cyan/30 bg-electric-cyan/10 text-electric-cyan"
                  }`}
                >
                  {badge}
                </span>
              )}
            </div>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {titlePrefix}{" "}
              <span className="text-electric-cyan">{titleAccent}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-steel-gray sm:text-base">
              {description}
            </p>
          </div>

          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
