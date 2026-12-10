
import {
  Cpu,
  Sparkles,
  Gamepad2,
  CalendarCheck,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Cpu,
    title: "High-Performance Gaming",
    description:
      "Experience smooth gameplay with powerful gaming hardware, high-refresh-rate displays and performance-focused setups.",
    tag: "POWERED TO PERFORM",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Premium Environment",
    description:
      "Step into an immersive gaming atmosphere designed for comfort, focus and unforgettable gaming sessions.",
    tag: "BUILT FOR IMMERSION",
  },
  {
    number: "03",
    icon: Gamepad2,
    title: "Multiple Gaming Zones",
    description:
      "From competitive PC gaming to console battles, racing simulators and VR adventures — find your perfect zone.",
    tag: "ONE DESTINATION",
  },
  {
    number: "04",
    icon: CalendarCheck,
    title: "Seamless Booking",
    description:
      "Choose your preferred gaming station, select a time and reserve your experience without unnecessary hassle.",
    tag: "BOOK WITH EASE",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-obsidian px-5 py-24 sm:px-8 lg:px-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-electric-cyan/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-neon-violet/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-electric-cyan" />
              <span className="text-xs font-bold tracking-[0.3em] text-electric-cyan">
                THE SSPIRE ADVANTAGE
              </span>
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              MORE THAN
              <br />
              <span className="text-electric-cyan">JUST GAMING.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-steel-gray sm:text-base">
            We bring together premium gaming technology, immersive spaces and
            an experience designed around every player.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-border-blue bg-deep-space/70 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-electric-cyan/50 hover:bg-gaming-slate"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-electric-cyan/10" />

                <div className="relative mb-10 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan transition-all duration-300 group-hover:bg-electric-cyan group-hover:text-obsidian">
                    <Icon size={26} strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-sm font-semibold text-steel-gray/50">
                    / {feature.number}
                  </span>
                </div>

                <div className="relative mt-auto">
                  <span className="mb-3 block text-[9px] font-bold tracking-[0.2em] text-electric-cyan">
                    {feature.tag}
                  </span>

                  <h3 className="mb-3 font-heading text-xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-6 text-steel-gray">
                    {feature.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="absolute bottom-6 right-6 text-steel-gray/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-electric-cyan"
                />
              </article>
            );
          })}
        </div>

        {/* Bottom trust statement */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border-blue bg-deep-space/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-electric-cyan/10 text-electric-cyan">
              <ShieldCheck size={24} />
            </div>

            <div>
              <h3 className="font-heading text-base font-bold text-white">
                Your Game. Your Zone. Your Experience.
              </h3>
              <p className="mt-1 text-sm text-steel-gray">
                Everything you need for your next gaming session.
              </p>
            </div>
          </div>

          <span className="text-xs font-bold tracking-[0.2em] text-electric-cyan">
            THIS IS SSPIRE.
          </span>
        </div>
      </div>
    </section>
  );
}
