
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  Gamepad2,
  Monitor,
  Clock3,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-obsidian sm:min-h-[740px] lg:min-h-[800px]">

      {/* Background Image */}
      <Image
        src="/images/hero-gaming-arena.jpg"
        alt="Premium SSPIRE gaming arena interior"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/20" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-transparent to-obsidian/30" />

      {/* Content */}
      <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-cyan" />
            </span>

            <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
              THE ULTIMATE GAMING DESTINATION
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-heading text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[88px]">
            ENTER THE
            <br />
            NEXT
            <span className="text-electric-cyan"> LEVEL.</span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            Step into a world built for gamers. Experience premium gaming
            setups, immersive environments, and unforgettable moments.
            Your next gaming session starts at SSPIRE.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/gaming"
              className="group flex items-center justify-center gap-3 rounded-lg bg-electric-cyan px-7 py-4 text-sm font-extrabold tracking-wide text-obsidian transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(99,229,255,0.25)]"
            >
              EXPLORE GAMING
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/booking"
              className="group flex items-center justify-center gap-3 rounded-lg border border-white/25 bg-white/5 px-7 py-4 text-sm font-bold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-electric-cyan hover:bg-electric-cyan/10 hover:text-electric-cyan"
            >
              <Play size={17} />
              BOOK YOUR SESSION
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-16 grid max-w-xl grid-cols-3 gap-5 border-t border-white/15 pt-8">

            <div>
              <Gamepad2 className="mb-3 h-5 w-5 text-electric-cyan" />
              <p className="text-sm font-bold text-white sm:text-base">
                Premium
              </p>
              <p className="mt-1 text-[10px] text-steel-gray sm:text-xs">
                Gaming Experience
              </p>
            </div>

            <div>
              <Monitor className="mb-3 h-5 w-5 text-electric-cyan" />
              <p className="text-sm font-bold text-white sm:text-base">
                23 Setups
              </p>
              <p className="mt-1 text-[10px] text-steel-gray sm:text-xs">
                Gaming Stations
              </p>
            </div>

            <div>
              <Clock3 className="mb-3 h-5 w-5 text-electric-cyan" />
              <p className="text-sm font-bold text-white sm:text-base">
                8 AM – 12 AM
              </p>
              <p className="mt-1 text-[10px] text-steel-gray sm:text-xs">
                Open Every Day
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-electric-cyan/60 to-transparent" />

    </section>
  );
}
