import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  Clock3,
  Gamepad2,
  Glasses,
  Monitor,
  Sparkles,
} from "lucide-react";
import { PRICING_CATEGORIES } from "@/config/gaming-data";
import { formatDuration, formatTaka } from "@/lib/pricing";

function getCategoryIcon(slug: string) {
  switch (slug) {
    case "room-03":
      return Gamepad2;
    case "room-04":
      return CarFront;
    case "room-05":
      return Glasses;
    default:
      return Monitor;
  }
}

export default function PricingPreview() {
  return (
    <section
      aria-labelledby="pricing-preview-title"
      className="relative overflow-hidden border-y border-white/[0.04] bg-deep-space/35 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-electric-cyan/[0.035] blur-[115px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-electric-cyan/80" />
              <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
                SIMPLE BY DESIGN
              </span>
            </div>
            <h2
              id="pricing-preview-title"
              className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
            >
              PICK YOUR SETUP.
              <br />
              <span className="text-electric-cyan">PLAY YOUR WAY.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-steel-gray sm:text-base sm:leading-8">
            Compare published hourly rates and session packages across all five
            rooms before you book.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr] lg:gap-5">
          <div className="relative isolate flex flex-col overflow-hidden rounded-2xl border border-electric-cyan/15 bg-[linear-gradient(145deg,rgba(17,27,45,0.96),rgba(8,13,24,0.98))] p-6 sm:p-8 lg:p-9">
            <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-electric-cyan/[0.07] blur-[90px]" />

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-electric-cyan/20 bg-electric-cyan/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] text-electric-cyan sm:text-[10px]">
              <Sparkles size={13} aria-hidden="true" />
              PUBLISHED RATES
            </span>

            <h3 className="mt-6 font-heading text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              Clear rates.
              <br />
              <span className="text-electric-cyan">No surprises.</span>
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-steel-gray">
              Compare each room&apos;s hourly price with its available packages,
              then request your preferred setup and time.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/gaming/pricing"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-[0.07em] text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                VIEW ALL PRICING
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/booking"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-xs font-bold tracking-[0.06em] text-white transition-colors hover:border-electric-cyan/35 hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              >
                <CalendarCheck size={15} aria-hidden="true" />
                PLAN A SESSION
              </Link>
            </div>

            <div className="mt-auto flex items-center gap-2 border-t border-white/[0.08] pt-6 sm:pt-8">
              <Clock3 size={15} className="shrink-0 text-electric-cyan" aria-hidden="true" />
              <p className="text-[11px] leading-5 text-steel-gray">
                Room 01 group discounts apply to 5-PC and full-room bookings.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {PRICING_CATEGORIES.map((category, index) => {
              const Icon = getCategoryIcon(category.slug);

              return (
                <article
                  key={category.slug}
                  className={`group flex min-h-[150px] items-start gap-4 rounded-2xl border border-white/[0.08] bg-obsidian/65 p-4 transition-all duration-300 hover:border-electric-cyan/30 hover:bg-obsidian/90 sm:p-5 ${
                    index === PRICING_CATEGORIES.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-electric-cyan transition-colors group-hover:border-electric-cyan/20 group-hover:bg-electric-cyan/[0.08]">
                    <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-sm font-bold text-white sm:text-base">
                      {category.name}
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-steel-gray sm:text-xs">
                      {category.devices}
                    </p>
                    <div className="mt-2 space-y-1">
                      {category.plans.map((plan) => (
                        <p
                          key={plan.id}
                          className="text-[10px] leading-5 text-electric-cyan sm:text-xs"
                        >
                          {plan.label}: {formatTaka(plan.hourlyRate)}/hr ·{" "}
                          {plan.packages
                            .map(
                              (sessionPackage) =>
                                `${formatDuration(sessionPackage.durationMinutes)} ${formatTaka(sessionPackage.price)}`,
                            )
                            .join(" · ")}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
