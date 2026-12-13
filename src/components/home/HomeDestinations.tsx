import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Dumbbell, Gamepad2, Utensils } from "lucide-react";

const destinations = [
  {
    href: "/gaming",
    eyebrow: "PLAY YOUR WAY",
    title: "SSPIRE Gaming",
    description: "Find a setup for competitive play, console sessions, racing, and VR.",
    action: "EXPLORE GAMING",
    image: "/images/rooms/competitive-pc-arena.jpg",
    imageAlt: "Gaming stations at SSPIRE",
    accent: "cyan",
    icon: Gamepad2,
  },
  {
    href: "/fit",
    eyebrow: "MEMBER BENEFIT",
    title: "SSPIRE Fit",
    description: "A compact training space, free for SSPIRE gaming members.",
    action: "MEET SSPIRE FIT",
    image: undefined,
    imageAlt: "",
    accent: "violet",
    icon: Dumbbell,
  },
  {
    href: "/eats",
    eyebrow: "FUEL YOUR GAME",
    title: "SSPIRE Eats",
    description: "Browse burgers, snacks, meals, and drinks with clear menu prices.",
    action: "VIEW THE MENU",
    image: "/images/eats/burgers-and-fast-food.jpg",
    imageAlt: "Illustrative chicken burger in a gaming cafe",
    accent: "orange",
    icon: Utensils,
  },
] as const;

const accentClasses = {
  cyan: {
    icon: "border-electric-cyan/25 bg-electric-cyan/10 text-electric-cyan",
    eyebrow: "text-electric-cyan",
    hover: "hover:border-electric-cyan/40",
  },
  violet: {
    icon: "border-neon-violet/25 bg-neon-violet/10 text-neon-violet",
    eyebrow: "text-neon-violet",
    hover: "hover:border-neon-violet/40",
  },
  orange: {
    icon: "border-warm-orange/25 bg-warm-orange/10 text-warm-orange",
    eyebrow: "text-warm-orange",
    hover: "hover:border-warm-orange/40",
  },
} as const;

export default function HomeDestinations() {
  return (
    <section
      aria-labelledby="home-destinations-title"
      className="relative overflow-hidden border-y border-white/[0.04] bg-deep-space/25 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-warm-orange/[0.025] blur-[110px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-electric-cyan/80" />
            <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
              MORE WAYS TO EXPERIENCE SSPIRE
            </span>
          </div>
          <h2
            id="home-destinations-title"
            className="font-heading text-3xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl"
          >
            Game. Train. <span className="text-electric-cyan">Refuel.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-steel-gray sm:text-base">
            Explore the gaming floor, the member fitness space, and the café menu.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {destinations.map((destination) => {
            const Icon = destination.icon;
            const accent = accentClasses[destination.accent];

            return (
              <Link
                key={destination.href}
                href={destination.href}
                className={`group overflow-hidden rounded-2xl border border-white/[0.09] bg-obsidian/70 transition-all duration-300 hover:-translate-y-1 hover:bg-deep-space/80 ${accent.hover} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan`}
              >
                <div className="relative h-44 overflow-hidden sm:h-48">
                  {destination.image ? (
                    <Image
                      src={destination.image}
                      alt={destination.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(168,121,255,0.28),transparent_32%),radial-gradient(circle_at_20%_90%,rgba(255,159,89,0.16),transparent_36%),linear-gradient(135deg,#111b2d,#080d18)]">
                      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/10" />
                  <div className={`absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border bg-obsidian/65 backdrop-blur-md ${accent.icon}`}>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <span className={`absolute bottom-4 left-4 text-[9px] font-extrabold tracking-[0.18em] ${accent.eyebrow}`}>
                    {destination.eyebrow}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                    {destination.title}
                  </h3>
                  <p className="mt-2 min-h-12 text-xs leading-6 text-steel-gray sm:text-sm">
                    {destination.description}
                  </p>
                  <span className={`mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.1em] ${accent.eyebrow}`}>
                    {destination.action}
                    <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
