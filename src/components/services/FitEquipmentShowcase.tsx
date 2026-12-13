import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FIT_EQUIPMENT } from "@/config/service-data";

const accentClasses = {
  cyan: {
    icon: "border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan group-hover:bg-electric-cyan group-hover:text-obsidian",
    glow: "bg-electric-cyan/[0.045]",
    tag: "border-electric-cyan/20 bg-electric-cyan/[0.06] text-electric-cyan",
  },
  orange: {
    icon: "border-warm-orange/20 bg-warm-orange/10 text-warm-orange group-hover:bg-warm-orange group-hover:text-obsidian",
    glow: "bg-warm-orange/[0.05]",
    tag: "border-warm-orange/20 bg-warm-orange/[0.06] text-warm-orange",
  },
  violet: {
    icon: "border-neon-violet/20 bg-neon-violet/10 text-neon-violet group-hover:bg-neon-violet group-hover:text-obsidian",
    glow: "bg-neon-violet/[0.05]",
    tag: "border-neon-violet/20 bg-neon-violet/[0.06] text-neon-violet",
  },
} as const;

export default function FitEquipmentShowcase() {
  return (
    <section
      id="fit-equipment"
      aria-labelledby="fit-equipment-title"
      className="relative overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-40 top-16 h-80 w-80 rounded-full bg-electric-cyan/[0.035] blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-neon-violet/[0.035] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl border border-white/[0.08] bg-[linear-gradient(120deg,rgba(99,229,255,0.07),rgba(17,27,45,0.78)_42%,rgba(168,121,255,0.08))] p-6 sm:p-8 lg:flex lg:items-end lg:justify-between lg:gap-10 lg:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-warm-orange/25 bg-warm-orange/[0.07] px-3 py-1.5 text-[9px] font-extrabold tracking-[0.15em] text-warm-orange sm:text-[10px]">
              <Sparkles size={13} aria-hidden="true" />
              COMPLIMENTARY MEMBER PERK
            </span>
            <h2
              id="fit-equipment-title"
              className="mt-5 font-heading text-3xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl"
            >
              A compact space to <span className="text-electric-cyan">reset and move.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-steel-gray sm:text-base">
              Explore the cardio and strength essentials available to SSPIRE
              gaming members.
            </p>
          </div>

          <div className="mt-6 max-w-sm rounded-2xl border border-warm-orange/20 bg-obsidian/50 p-4 sm:p-5 lg:mt-0 lg:shrink-0">
            <p className="text-[9px] font-extrabold tracking-[0.16em] text-warm-orange sm:text-[10px]">
              MEMBER ACCESS
            </p>
            <p className="mt-2 font-heading text-lg font-bold text-white">
              Free for SSPIRE gaming members
            </p>
            <p className="mt-1 text-xs leading-5 text-steel-gray">
              Included with your gaming membership.
            </p>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold tracking-[0.2em] text-electric-cyan sm:text-[10px]">
              EQUIPMENT SHOWCASE
            </p>
            <h3 className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl">
              Equipment &amp; essentials.
            </h3>
          </div>
          <span className="rounded-full border border-white/[0.1] bg-white/[0.025] px-3 py-1.5 text-[9px] font-bold tracking-[0.12em] text-steel-gray sm:text-[10px]">
            BUILT FOR GAMING MEMBERS
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FIT_EQUIPMENT.map((item, index) => {
            const Icon = item.icon;
            const accent = accentClasses[item.accent];

            return (
              <article
                key={item.id}
                className="group relative isolate flex min-h-[195px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-deep-space/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-deep-space/85 sm:min-h-[210px] sm:p-6"
              >
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 -z-10 h-36 w-36 rounded-full blur-[55px] transition-opacity group-hover:opacity-100 ${accent.glow}`}
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300 ${accent.icon}`}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="font-heading text-xs font-semibold text-steel-gray/50">
                    / {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-auto pt-6">
                  {item.quantity && (
                    <span className={`mb-2 inline-flex rounded-full border px-2.5 py-1 text-[8px] font-extrabold tracking-[0.12em] ${accent.tag}`}>
                      {item.quantity}
                    </span>
                  )}
                  <h3 className="font-heading text-base font-bold leading-snug text-white sm:text-lg">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-steel-gray sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="font-heading text-base font-bold text-white sm:text-lg">
              Make your next session a little more active.
            </p>
            <p className="mt-1 text-xs leading-5 text-steel-gray sm:text-sm">
              Explore the gaming zones that come with your SSPIRE member experience.
            </p>
          </div>
          <Link
            href="/gaming/rooms"
            className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-electric-cyan/25 bg-electric-cyan/[0.06] px-4 py-3 text-xs font-extrabold tracking-[0.06em] text-electric-cyan transition-colors hover:bg-electric-cyan hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            EXPLORE GAMING ZONES
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
