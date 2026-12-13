import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function LaunchPreview() {
  return (
    <section
      aria-labelledby="launch-preview-title"
      className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid overflow-hidden rounded-3xl border border-white/[0.09] bg-deep-space/65 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-neon-violet/25 bg-neon-violet/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] text-neon-violet sm:text-[10px]">
              <Sparkles size={13} aria-hidden="true" />
              SSPIRE IS COMING SOON
            </span>

            <h2
              id="launch-preview-title"
              className="mt-6 font-heading text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl"
            >
              Your next great
              <br />
              <span className="text-electric-cyan">game night starts here.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-steel-gray sm:text-base sm:leading-8">
              Explore the five zones, find your setup, and get ready for a new
              gaming destination in Khulna. Final opening details and rates will
              be shared soon.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/gaming/rooms"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-[0.07em] text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
              >
                EXPLORE ALL ZONES
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/booking"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-xs font-bold tracking-[0.06em] text-white transition-colors hover:border-electric-cyan/35 hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              >
                <CalendarCheck size={15} aria-hidden="true" />
                PLAN A SESSION
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-[10px] font-semibold tracking-[0.08em] text-steel-gray sm:text-xs">
              <span>5 DEDICATED ZONES</span>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-electric-cyan/70 sm:block" />
              <span>23 GAMING SETUPS</span>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-electric-cyan/70 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-electric-cyan" aria-hidden="true" />
                KHULNA, BANGLADESH
              </span>
            </div>
          </div>

          <div className="relative min-h-[260px] overflow-hidden sm:min-h-[340px] lg:min-h-[470px]">
            <Image
              src="/images/rooms/console-arena.jpg"
              alt="A premium console lounge prepared for friendly matches"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/10 to-obsidian/10 lg:bg-gradient-to-r lg:from-deep-space/70 lg:via-transparent lg:to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
              <div>
                <p className="text-[9px] font-bold tracking-[0.2em] text-electric-cyan sm:text-[10px]">
                  THE SSPIRE EXPERIENCE
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
                  Play together. Play your way.
                </p>
              </div>
              <Link
                href="/gaming"
                aria-label="Learn more about SSPIRE Gaming"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-obsidian/60 text-white backdrop-blur-md transition-colors hover:border-electric-cyan hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              >
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
