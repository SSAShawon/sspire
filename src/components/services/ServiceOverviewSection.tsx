import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

interface ServiceOverviewSectionProps {
  introTitle: string;
  introAccent: string;
  introText: string;
  actionLabel: string;
  actionHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  highlights: { title: string; detail: string }[];
}

export default function ServiceOverviewSection({
  introTitle,
  introAccent,
  introText,
  actionLabel,
  actionHref,
  secondaryLabel,
  secondaryHref,
  highlights,
}: ServiceOverviewSectionProps) {
  return (
    <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-8 sm:space-y-10">
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-white/[0.08] bg-deep-space/65 p-6 transition-colors hover:border-electric-cyan/25 hover:bg-deep-space/90 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-cyan/[0.07] text-electric-cyan">
                  <Sparkles size={20} aria-hidden="true" />
                </span>
                <span className="font-heading text-xs font-semibold text-steel-gray/55">
                  / {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-7 font-heading text-xl font-bold text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-steel-gray">
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-electric-cyan/15 bg-[linear-gradient(135deg,rgba(17,27,45,0.96),rgba(8,13,24,0.98))] p-6 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-11">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-electric-cyan/[0.06] blur-[100px]" />
          <div className="relative max-w-2xl">
            <span className="text-[9px] font-bold tracking-[0.18em] text-electric-cyan sm:text-[10px]">
              YOUR SSPIRE EXPERIENCE
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              {introTitle}{" "}
              <span className="text-electric-cyan">{introAccent}</span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-steel-gray sm:text-base">
              {introText}
            </p>
          </div>

          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              href={actionHref}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-[0.06em] text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              {actionLabel}
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-xs font-bold tracking-[0.05em] text-white transition-colors hover:border-electric-cyan/35 hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
            >
              {secondaryLabel}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
