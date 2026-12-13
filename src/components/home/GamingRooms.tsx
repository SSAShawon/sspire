import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Gamepad2,
  Glasses,
  Monitor,
} from "lucide-react";
import { GAMING_ROOMS } from "@/config/gaming-data";

function getRoomIcon(filterGroup: string) {
  switch (filterGroup) {
    case "CONSOLE":
      return Gamepad2;
    case "SIM":
      return CarFront;
    case "VR":
      return Glasses;
    default:
      return Monitor;
  }
}

export default function GamingRooms() {
  return (
    <section
      id="gaming-zones"
      aria-labelledby="gaming-zones-title"
      className="relative overflow-hidden bg-obsidian px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-48 top-20 h-96 w-96 rounded-full bg-electric-cyan/[0.035] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-electric-cyan/80" />
              <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
                FIND YOUR PLAYSTYLE
              </span>
            </div>
            <h2
              id="gaming-zones-title"
              className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
            >
              ONE ARENA.
              <br />
              <span className="text-electric-cyan">FIVE WAYS TO PLAY.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-steel-gray sm:text-base sm:leading-8">
              Find the setup that fits your session—from focused solo play to
              full-squad competition, console rivalries, sim racing, and VR.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 sm:w-fit">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-cyan/[0.08] text-electric-cyan">
              <Gamepad2 size={21} aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-white">5 zones</p>
              <p className="text-xs text-steel-gray">23 dedicated setups</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {GAMING_ROOMS.map((room) => {
            const Icon = getRoomIcon(room.filterGroup);
            const isFeatured = Boolean(room.featured);

            return (
              <article
                key={room.id}
                className={`group overflow-hidden rounded-2xl border border-white/[0.08] bg-deep-space/70 transition-all duration-300 hover:-translate-y-1 hover:border-electric-cyan/35 hover:bg-deep-space ${
                  isFeatured ? "sm:col-span-2" : ""
                }`}
              >
                <Link
                  href={`/gaming/rooms/${room.id}`}
                  aria-label={`Explore ${room.name}`}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric-cyan"
                >
                  <div
                    className={`relative overflow-hidden ${
                      isFeatured ? "h-[250px] sm:h-[340px]" : "h-[250px] sm:h-[290px]"
                    }`}
                  >
                    <Image
                      src={room.image}
                      alt={`${room.name} at SSPIRE`}
                      fill
                      sizes={
                        isFeatured
                          ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-obsidian/10" />
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
                      <span className="rounded-full border border-white/15 bg-obsidian/65 px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] text-white/90 backdrop-blur-md sm:text-[10px]">
                        ZONE {room.id}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-obsidian/50 text-white backdrop-blur-md">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                      <p className="mb-2 text-[9px] font-bold tracking-[0.2em] text-electric-cyan sm:text-[10px]">
                        {room.category}
                      </p>
                      <h3 className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
                        {room.name}
                      </h3>
                    </div>
                  </div>
                </Link>

                <div className="p-5 sm:p-6">
                  <p className="min-h-[48px] text-sm leading-6 text-steel-gray">
                    {room.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/90">
                      <Icon size={15} className="text-electric-cyan" aria-hidden="true" />
                      {room.devices}
                    </span>
                    <Link
                      href={`/gaming/rooms/${room.id}`}
                      className="group/link inline-flex items-center gap-1.5 rounded-md text-xs font-bold tracking-wide text-electric-cyan transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
                    >
                      EXPLORE ZONE
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-9 flex justify-center sm:mt-11">
          <Link
            href="/gaming/rooms"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white transition-all hover:border-electric-cyan/40 hover:bg-electric-cyan/[0.06] hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            VIEW ALL GAMING ZONES
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
