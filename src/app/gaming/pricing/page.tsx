import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  Check,
  Clock3,
  Gamepad2,
  Glasses,
  Monitor,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import { PRICING_CATEGORIES } from "@/config/gaming-data";
import { formatTaka } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare SSPIRE gaming room hourly rates, session packages, and Room 01 PC team discounts.",
};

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

export default function GamingPricingPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="SIMPLE & TRANSPARENT"
        titlePrefix="EXPERIENCE"
        titleAccent="PRICING."
        description="Compare hourly rates and session packages across all five rooms. Room 01 also offers team discounts for 5-PC and full-room bookings."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gaming", href: "/gaming" },
          { label: "Pricing" },
        ]}
        badge="OPEN DAILY · 8 AM–12 AM"
        actions={
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white"
          >
            <CalendarCheck size={17} />
            COMPARE &amp; BOOK
          </Link>
        }
      />

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRICING_CATEGORIES.map((category) => {
              const Icon = getCategoryIcon(category.slug);

              return (
                <article
                  key={category.roomId}
                  className="group flex flex-col justify-between rounded-2xl border border-border-blue bg-deep-space/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric-cyan/50 hover:bg-gaming-slate sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan transition-all group-hover:bg-electric-cyan group-hover:text-obsidian">
                        <Icon size={23} strokeWidth={1.7} />
                      </div>
                      <span className="font-heading text-sm font-semibold text-steel-gray/50">
                        / {category.number}
                      </span>
                    </div>

                    <h2 className="mt-6 font-heading text-xl font-bold text-white sm:text-2xl">
                      {category.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-steel-gray">
                      {category.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs font-medium text-white">
                      <Clock3 size={14} className="text-electric-cyan" />
                      <span>{category.devices}</span>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-border-blue/70 pt-5">
                      {category.plans.map((plan) => (
                        <div
                          key={plan.id}
                          className="rounded-xl border border-border-blue/80 bg-obsidian/60 p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-heading text-sm font-bold text-white">
                              {plan.label}
                            </h3>
                            <span className="text-[10px] text-steel-gray">
                              {plan.unitLabel}
                            </span>
                          </div>
                          <p className="mt-3 font-heading text-xl font-bold text-electric-cyan">
                            {formatTaka(plan.hourlyRate)}
                            <span className="ml-1 text-xs font-semibold text-steel-gray">
                              / hour
                            </span>
                          </p>
                          {plan.packages.length > 0 && (
                            <div className="mt-3 space-y-2 border-t border-border-blue/70 pt-3">
                              {plan.packages.map((sessionPackage) => {
                                const hourlyEquivalent =
                                  (plan.hourlyRate * sessionPackage.durationMinutes) / 60;
                                const difference =
                                  hourlyEquivalent - sessionPackage.price;

                                return (
                                  <div
                                    key={sessionPackage.id}
                                    className="flex flex-wrap items-center justify-between gap-2 text-xs"
                                  >
                                    <span className="text-steel-gray">
                                      {sessionPackage.label} package
                                    </span>
                                    <span className="font-bold text-white">
                                      {formatTaka(sessionPackage.price)}
                                      {difference > 0 && (
                                        <span className="ml-2 font-semibold text-electric-cyan">
                                          Save {formatTaka(difference)}
                                        </span>
                                      )}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-border-blue/70 pt-4">
                      {category.includedFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs text-steel-gray"
                        >
                          <Check
                            size={14}
                            className="mt-0.5 shrink-0 text-electric-cyan"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {category.roomId === "01" && (
                      <p className="mt-4 rounded-lg border border-electric-cyan/20 bg-electric-cyan/[0.06] p-3 text-xs leading-5 text-steel-gray">
                        Group discount: 5 PCs get 5% off; all 10 PCs get 10%
                        off. Other group sizes do not receive a group discount.
                        Package and group discounts are not combined.
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-border-blue pt-5">
                    <Link
                      href={`/gaming/rooms/${category.roomId}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-electric-cyan transition-colors hover:bg-electric-cyan hover:text-obsidian"
                    >
                      VIEW ROOM
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-7 text-center text-xs text-steel-gray">
            Prices are shown per station or setup. No tax is currently applied.
          </p>
        </div>
      </section>

      <section className="border-t border-border-blue/60 bg-deep-space/30 px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            {
              title: "Hourly play",
              description:
                "Book the time you need at the published hourly rate for your selected setup.",
            },
            {
              title: "Session packages",
              description:
                "Choose a listed package when available. Booking compares its price with the hourly rate for the same duration.",
            },
            {
              title: "Room 01 team rates",
              description:
                "The 5-PC team discount and full 10-PC room discount apply only to Room 01 PC hourly bookings by default.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border-blue bg-obsidian/60 p-6"
            >
              <h2 className="font-heading text-lg font-bold text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-steel-gray">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
