
import Link from "next/link";
import {
  Monitor,
  Gamepad2,
  Joystick,
  CarFront,
  Glasses,
  Clock3,
  ArrowRight,
} from "lucide-react";

const pricingCategories = [
  {
    number: "01",
    name: "Gaming PC",
    description: "High-performance PC gaming experience.",
    icon: Monitor,
    devices: "Standard Gaming Stations",
  },
  {
    number: "02",
    name: "PlayStation 5",
    description: "Experience next-generation console gaming.",
    icon: Gamepad2,
    devices: "PS5 Console Stations",
  },
  {
    number: "03",
    name: "Xbox",
    description: "Enjoy immersive Xbox gaming sessions.",
    icon: Joystick,
    devices: "Xbox Console Stations",
  },
  {
    number: "04",
    name: "Racing Simulator",
    description: "Feel every turn with dedicated racing setups.",
    icon: CarFront,
    devices: "Racing Simulator Setups",
  },
  {
    number: "05",
    name: "VR Gaming",
    description: "Step into a whole new virtual world.",
    icon: Glasses,
    devices: "Virtual Reality Setup",
  },
];

export default function PricingPreview() {
  return (
    <section className="relative overflow-hidden bg-obsidian px-5 py-24 sm:px-8 lg:px-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-electric-cyan/5 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-neon-violet/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-electric-cyan" />
              <span className="text-xs font-bold tracking-[0.3em] text-electric-cyan">
                SIMPLE & TRANSPARENT
              </span>
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              CHOOSE YOUR
              <br />
              <span className="text-electric-cyan">EXPERIENCE.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-steel-gray sm:text-base">
            Find the perfect gaming setup for your next session.
            Explore our gaming categories and upcoming hourly rates.
          </p>
        </div>

        {/* Pricing categories */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pricingCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.number}
                className="group relative overflow-hidden rounded-2xl border border-border-blue bg-deep-space/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric-cyan/50 hover:bg-gaming-slate"
              >
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-electric-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-electric-cyan/10" />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan transition-all duration-300 group-hover:bg-electric-cyan group-hover:text-obsidian">
                    <Icon size={26} strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-sm font-semibold text-steel-gray/50">
                    / {category.number}
                  </span>
                </div>

                <div className="relative mt-8">
                  <h3 className="font-heading text-xl font-bold text-white">
                    {category.name}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-steel-gray">
                    {category.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs text-steel-gray">
                    <Clock3 size={14} className="text-electric-cyan" />
                    <span>{category.devices}</span>
                  </div>
                </div>

                <div className="relative mt-6 border-t border-border-blue pt-5">
                  <span className="text-[10px] font-bold tracking-[0.18em] text-steel-gray">
                    HOURLY PRICING
                  </span>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="font-heading text-lg font-bold text-electric-cyan">
                      Coming Soon
                    </span>

                    <span className="rounded-full border border-electric-cyan/20 bg-electric-cyan/5 px-3 py-1 text-[9px] font-bold tracking-wider text-electric-cyan">
                      STAY TUNED
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-border-blue bg-deep-space/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Every session starts with a choice.
            </h3>
            <p className="mt-2 text-sm text-steel-gray">
              Discover all our gaming experiences at SSPIRE.
            </p>
          </div>

          <Link
            href="/gaming/pricing"
            className="group inline-flex items-center justify-center gap-3 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-bold text-obsidian transition-all duration-300 hover:bg-white"
          >
            VIEW FULL PRICING
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
