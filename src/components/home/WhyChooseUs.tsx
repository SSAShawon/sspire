import {
  CalendarCheck,
  Cpu,
  Gamepad2,
  Users,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Cpu,
    title: "Gear built for play",
    description:
      "High-performance PCs, high-refresh displays, and gaming-ready peripherals for smooth sessions.",
    tag: "PERFORMANCE FIRST",
  },
  {
    number: "02",
    icon: Gamepad2,
    title: "Five ways to play",
    description:
      "Switch from competitive PC matches to console, sim racing, or immersive VR.",
    tag: "FIND YOUR ZONE",
  },
  {
    number: "03",
    icon: Users,
    title: "Bring your whole squad",
    description:
      "Linked PC stations and comfortable console lounges make game night better together.",
    tag: "MADE FOR CREWS",
  },
  {
    number: "04",
    icon: CalendarCheck,
    title: "Easy to plan",
    description:
      "Choose a zone, pick a time, and send a session request before your next visit.",
    tag: "PLAN AHEAD",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      aria-labelledby="why-sspire-title"
      className="relative overflow-hidden bg-obsidian px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-48 bottom-0 h-96 w-96 rounded-full bg-electric-cyan/[0.035] blur-[125px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-electric-cyan/80" />
              <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
                THE SSPIRE EXPERIENCE
              </span>
            </div>
            <h2
              id="why-sspire-title"
              className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
            >
              BUILT AROUND
              <br />
              <span className="text-electric-cyan">YOUR GAME.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-steel-gray sm:text-base sm:leading-8">
            Thoughtful setups, distinct spaces, and the right gear—all in one
            place, whether you play solo or with your squad.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="group relative flex min-h-[255px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-deep-space/55 p-5 transition-all duration-300 hover:border-electric-cyan/30 hover:bg-deep-space/85 sm:min-h-[275px] sm:p-6"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-electric-cyan/0 blur-3xl transition-colors duration-500 group-hover:bg-electric-cyan/[0.07]" />
                <div className="relative flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric-cyan/15 bg-electric-cyan/[0.07] text-electric-cyan transition-colors duration-300 group-hover:bg-electric-cyan group-hover:text-obsidian">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="font-heading text-xs font-semibold text-steel-gray/55">
                    / {feature.number}
                  </span>
                </div>

                <div className="relative mt-auto pt-8">
                  <span className="mb-2 block text-[9px] font-bold tracking-[0.17em] text-electric-cyan/85">
                    {feature.tag}
                  </span>
                  <h3 className="font-heading text-lg font-bold leading-snug text-white sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-steel-gray sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="font-heading text-base font-bold text-white sm:text-lg">
              One arena. Your kind of game.
            </p>
            <p className="mt-1 text-xs leading-5 text-steel-gray sm:text-sm">
              Discover the spaces, setups, and games waiting at SSPIRE.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[9px] font-bold tracking-[0.14em] text-steel-gray sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-cyan" />
            PREMIUM GAMING · KHULNA
          </span>
        </div>
      </div>
    </section>
  );
}
