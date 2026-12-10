
import Link from "next/link";
import {
  Monitor,
  Gamepad2,
  CarFront,
  Glasses,
  ArrowRight,
  Radio,
  Clock3,
  Activity,
} from "lucide-react";

const zones = [
  {
    name: "Competitive PC Arena",
    category: "STANDARD GAMING",
    count: 10,
    icon: Monitor,
    number: "01",
  },
  {
    name: "Individual PC Zone",
    category: "STANDARD GAMING",
    count: 5,
    icon: Monitor,
    number: "02",
  },
  {
    name: "Console Arena",
    category: "CONSOLE GAMING",
    count: 5,
    icon: Gamepad2,
    number: "03",
  },
  {
    name: "Racing Simulator Zone",
    category: "RACING EXPERIENCE",
    count: 2,
    icon: CarFront,
    number: "04",
  },
  {
    name: "VR Zone",
    category: "VIRTUAL REALITY",
    count: 1,
    icon: Glasses,
    number: "05",
  },
];

export default function LiveAvailability() {
  return (
    <section className="relative overflow-hidden bg-deep-space px-5 py-24 sm:px-8 lg:px-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-electric-cyan/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-electric-cyan" />
              <span className="text-xs font-bold tracking-[0.3em] text-electric-cyan">
                YOUR NEXT SESSION STARTS HERE
              </span>
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              CHECK THE
              <br />
              <span className="text-electric-cyan">BATTLEFIELD.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-steel-gray sm:text-base">
            Explore our gaming zones and discover the setup that matches your
            style. Your next gaming experience is waiting.
          </p>
        </div>

        {/* Total setups overview */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-electric-cyan/30 bg-electric-cyan/5 p-6 sm:col-span-2 lg:col-span-1">
            <span className="text-xs font-bold tracking-[0.2em] text-electric-cyan">
              TOTAL GAMING SETUPS
            </span>

            <div className="mt-4 flex items-end gap-2">
              <span className="font-heading text-6xl font-bold text-white">
                23
              </span>
              <span className="mb-2 text-sm text-steel-gray">SETUPS</span>
            </div>

            <p className="mt-2 text-xs text-steel-gray">
              Across 5 dedicated gaming zones
            </p>
          </div>

          {[
            { label: "STANDARD PC", value: "15", icon: Monitor },
            { label: "CONSOLES", value: "5", icon: Gamepad2 },
            { label: "SPECIALIZED", value: "3", icon: Activity },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-border-blue bg-obsidian/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-steel-gray">
                    {item.label}
                  </span>
                  <Icon size={20} className="text-electric-cyan" />
                </div>

                <div className="mt-4 font-heading text-4xl font-bold text-white">
                  {item.value}
                </div>

                <p className="mt-2 text-xs text-steel-gray">
                  Gaming stations
                </p>
              </div>
            );
          })}
        </div>

        {/* Availability status banner */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border-blue bg-obsidian/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan">
              <Radio size={22} />
            </div>

            <div>
              <h3 className="font-heading font-bold text-white">
                Live Availability System
              </h3>
              <p className="mt-1 text-xs text-steel-gray sm:text-sm">
                Real-time station tracking will be available soon.
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-electric-cyan/20 bg-electric-cyan/5 px-4 py-2 text-[10px] font-bold tracking-wider text-electric-cyan">
            <Clock3 size={13} />
            LIVE DATA COMING SOON
          </span>
        </div>

        {/* Gaming zones */}
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {zones.map((zone) => {
            const Icon = zone.icon;

            return (
              <article
                key={zone.number}
                className="group flex items-center gap-4 rounded-xl border border-border-blue bg-obsidian/60 p-5 transition-all duration-300 hover:border-electric-cyan/40 hover:bg-gaming-slate"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric-cyan/10 text-electric-cyan transition-colors group-hover:bg-electric-cyan group-hover:text-obsidian">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[9px] font-bold tracking-[0.16em] text-electric-cyan">
                    {zone.category}
                  </span>

                  <h3 className="mt-1 truncate font-heading text-sm font-bold text-white">
                    {zone.name}
                  </h3>

                  <p className="mt-1 text-xs text-steel-gray">
                    {zone.count} {zone.count === 1 ? "Setup" : "Setups"}
                  </p>
                </div>

                <span className="font-heading text-xs font-semibold text-steel-gray/50">
                  /{zone.number}
                </span>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-border-blue bg-obsidian/70 p-6 sm:flex-row sm:p-8">
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Find your perfect gaming station.
            </h3>
            <p className="mt-2 text-sm text-steel-gray">
              Explore all five gaming zones at SSPIRE.
            </p>
          </div>

          <Link
            href="/gaming/rooms"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-bold text-obsidian transition-all duration-300 hover:bg-white sm:w-auto"
          >
            EXPLORE GAMING ZONES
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
