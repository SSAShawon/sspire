import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Utensils } from "lucide-react";
import { EATS_MENU_CATEGORIES } from "@/config/service-data";
import { formatTaka } from "@/lib/pricing";

const accentClasses = {
  cyan: {
    border: "border-electric-cyan/20",
    text: "text-electric-cyan",
    badge: "border-electric-cyan/20 bg-electric-cyan/[0.07] text-electric-cyan",
  },
  orange: {
    border: "border-warm-orange/20",
    text: "text-warm-orange",
    badge: "border-warm-orange/20 bg-warm-orange/[0.07] text-warm-orange",
  },
  violet: {
    border: "border-neon-violet/20",
    text: "text-neon-violet",
    badge: "border-neon-violet/20 bg-neon-violet/[0.07] text-neon-violet",
  },
} as const;

export default function EatsMenu() {
  return (
    <section
      id="eats-menu"
      aria-labelledby="eats-menu-heading"
      className="relative overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-warm-orange/[0.045] blur-[115px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-warm-orange" />
              <span className="text-[10px] font-bold tracking-[0.22em] text-warm-orange sm:text-xs">
                SSPIRE EATS MENU
              </span>
            </div>
            <h2
              id="eats-menu-heading"
              className="font-heading text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl"
            >
              Fuel your <span className="text-warm-orange">game.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-steel-gray sm:text-base">
              Browse the café menu by category. Prices are shown in Bangladeshi
              Taka; food photos are illustrative.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-warm-orange/20 bg-warm-orange/[0.06] px-3.5 py-2 text-[9px] font-extrabold tracking-[0.13em] text-warm-orange sm:text-[10px]">
            <Utensils size={14} aria-hidden="true" />
            QUICK BITES · GOOD GAMES
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {EATS_MENU_CATEGORIES.map((category, index) => {
            const accent = accentClasses[category.accent];

            return (
              <article
                key={category.id}
                className={`group overflow-hidden rounded-2xl border bg-deep-space/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-space/90 ${accent.border}`}
              >
                <div className="relative h-44 overflow-hidden sm:h-48">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/5" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <div>
                      <span className={`mb-2 inline-flex rounded-full border px-2.5 py-1 text-[8px] font-extrabold tracking-[0.14em] ${accent.badge}`}>
                        CATEGORY {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                        {category.name}
                      </h3>
                    </div>
                    <Utensils className={`mb-1 shrink-0 ${accent.text}`} size={20} aria-hidden="true" />
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="mb-2 text-xs leading-5 text-steel-gray">
                    {category.description}
                  </p>
                  <ul className="divide-y divide-white/[0.07]">
                    {category.items.map((item) => (
                      <li key={item.name} className="flex items-start justify-between gap-4 py-3.5">
                        <div className="min-w-0">
                          <h4 className="font-heading text-sm font-bold leading-snug text-white">
                            {item.name}
                          </h4>
                          <p className="mt-1 text-[11px] leading-5 text-steel-gray">
                            {item.description}
                          </p>
                        </div>
                        <span className={`shrink-0 pt-0.5 font-heading text-sm font-bold ${accent.text}`}>
                          {formatTaka(item.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[linear-gradient(110deg,rgba(255,159,89,0.07),rgba(17,27,45,0.65),rgba(99,229,255,0.05))] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="font-heading text-base font-bold text-white sm:text-lg">
              Questions about the menu?
            </p>
            <p className="mt-1 text-xs leading-5 text-steel-gray sm:text-sm">
              Contact SSPIRE for café and menu enquiries.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-warm-orange px-4 py-3 text-xs font-extrabold tracking-[0.06em] text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            CONTACT SSPIRE
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
