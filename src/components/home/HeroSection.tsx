import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Gamepad2,
  MapPin,
  Monitor,
} from "lucide-react";

const heroStats = [
  { icon: Gamepad2, value: "05", label: "Dedicated zones" },
  { icon: Monitor, value: "23", label: "Gaming setups" },
  { icon: Clock3, value: "16 hrs", label: "Open every day" },
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[700px] items-center overflow-hidden bg-obsidian sm:min-h-[740px] lg:min-h-[calc(100svh-5rem)]"
    >
      <Image
        src="/images/hero-gaming-arena.jpg"
        alt="A neon-lit gaming arena with high-performance PC stations"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-[58%_center] sm:object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,13,24,0.97)_0%,rgba(8,13,24,0.82)_43%,rgba(8,13,24,0.28)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,13,24,0.96)_0%,transparent_42%,rgba(8,13,24,0.28)_100%)]" />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-obsidian/55 px-4 py-2.5 text-[10px] font-bold tracking-[0.18em] text-white/90 shadow-lg backdrop-blur-md sm:text-xs">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-electric-cyan/60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-electric-cyan" />
            </span>
            <MapPin size={14} className="text-electric-cyan" />
            COMING SOON TO KHULNA
          </div>

          <h1
            id="hero-title"
            className="max-w-4xl font-heading text-[clamp(3.25rem,8vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.055em] text-white"
          >
            YOUR NEXT LEVEL
            <br />
            <span className="text-electric-cyan">STARTS HERE.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8 lg:text-lg">
            Rally your crew, find your zone, and play your way. Competitive PCs,
            console lounges, racing simulators, and VR—coming together at
            SSPIRE.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/booking"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-electric-cyan px-7 py-4 text-sm font-extrabold tracking-wide text-obsidian shadow-[0_12px_40px_rgba(99,229,255,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_42px_rgba(99,229,255,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              PLAN YOUR SESSION
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/gaming/rooms"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/[0.04] px-7 py-4 text-sm font-bold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-electric-cyan/60 hover:bg-white/[0.08] hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              EXPLORE THE ZONES
            </Link>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 border-t border-white/15 pt-6 sm:mt-14 sm:pt-7">
            {heroStats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className={`min-w-0 pr-3 sm:pr-6 ${
                    index > 0 ? "border-l border-white/15 pl-3 sm:pl-6" : ""
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2 text-electric-cyan">
                    <Icon size={16} aria-hidden="true" />
                    <span className="font-heading text-xl font-bold text-white sm:text-2xl">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-[10px] leading-4 text-slate-300 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-electric-cyan/45 to-transparent" />
    </section>
  );
}
