import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Gamepad2,
  MapPin,
  Monitor,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import { GAMES_LIBRARY, GAMING_ROOMS, SITE_INFO } from "@/config/gaming-data";

export const metadata: Metadata = {
  title: "Gaming Overview",
  description:
    "Explore 5 gaming zones, 23 setups, flagship games, and session options at SSPIRE in Khulna.",
};

export default function GamingOverviewPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="SSPIRE GAMING ARENA"
        titlePrefix="NEXT-LEVEL"
        titleAccent="GAMING."
        description="Five dedicated zones, 23 high-performance setups, and a curated game library built for competitive squads, solo campaigns, console rivalries, sim racing, and VR immersion."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gaming" }]}
        badge="23 TOTAL SETUPS"
        actions={
          <>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white"
            >
              BOOK A SESSION
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/gaming/rooms"
              className="inline-flex items-center gap-2 rounded-lg border border-border-blue bg-obsidian/70 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-electric-cyan hover:text-electric-cyan"
            >
              EXPLORE ROOMS
            </Link>
          </>
        }
      />

      {/* Quick Stats */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Monitor,
              label: "GAMING STATIONS",
              value: `${SITE_INFO.totalSetups}`,
              note: "PC, PS5, Xbox, Sim & VR",
            },
            {
              icon: Gamepad2,
              label: "DEDICATED ZONES",
              value: `0${SITE_INFO.totalZones}`,
              note: "Tailored environments",
            },
            {
              icon: Clock3,
              label: "OPENING HOURS",
              value: "16 HRS",
              note: SITE_INFO.hours,
            },
            {
              icon: MapPin,
              label: "DESTINATION",
              value: "KHULNA",
              note: SITE_INFO.city,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border-blue bg-deep-space/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.22em] text-steel-gray">
                    {stat.label}
                  </span>
                  <Icon size={20} className="text-electric-cyan" />
                </div>
                <p className="mt-4 font-heading text-3xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-steel-gray">{stat.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gaming Zones Preview */}
      <section className="border-t border-border-blue/60 bg-deep-space/30 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-9 bg-electric-cyan" />
                <span className="text-xs font-bold tracking-[0.28em] text-electric-cyan">
                  5 GAMING ZONES
                </span>
              </div>
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                CHOOSE YOUR <span className="text-electric-cyan">ZONE.</span>
              </h2>
            </div>

            <Link
              href="/gaming/rooms"
              className="group inline-flex items-center gap-2 text-sm font-bold text-electric-cyan transition-colors hover:text-white"
            >
              VIEW ALL ROOMS
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GAMING_ROOMS.map((room) => (
              <article
                key={room.id}
                className="group overflow-hidden rounded-2xl border border-border-blue bg-deep-space/80 transition-all duration-300 hover:-translate-y-1 hover:border-electric-cyan/50"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/30 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-obsidian/70 px-3 py-1 text-[10px] font-bold tracking-wider text-electric-cyan backdrop-blur-md">
                    ROOM {room.id}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                      {room.category}
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-bold text-white">
                      {room.name}
                    </h3>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm leading-6 text-steel-gray">
                    {room.tagline}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border-blue pt-4">
                    <span className="text-xs font-semibold text-white">
                      {room.devices}
                    </span>
                    <Link
                      href={`/gaming/rooms/${room.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-cyan hover:text-white"
                    >
                      DETAILS
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Games + Pricing Navigation */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-border-blue bg-deep-space/70 p-8">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan">
                <Sparkles size={22} />
              </div>
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                {GAMES_LIBRARY.length}+ Curated Flagship Titles
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-gray">
                From tactical 5v5 shooters like VALORANT and Modern Warfare III
                to couch classics like EA SPORTS FC 26, Mortal Kombat 1, and
                open-world epics.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/gaming/games"
                className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-5 py-3 text-sm font-bold text-obsidian transition-colors hover:bg-white"
              >
                BROWSE GAME LIBRARY
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border-blue bg-deep-space/70 p-8">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan">
                <ShieldCheck size={22} />
              </div>
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                Simple & Transparent Pricing
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-gray">
                Explore hourly categories across Gaming PC, PlayStation 5, Xbox,
                Racing Simulator, and VR Gaming. Ask our team for today&apos;s
                rates and station availability.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/gaming/pricing"
                className="inline-flex items-center gap-2 rounded-lg border border-electric-cyan/40 bg-electric-cyan/10 px-5 py-3 text-sm font-bold text-electric-cyan transition-all hover:bg-electric-cyan hover:text-obsidian"
              >
                VIEW PRICING CATEGORIES
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
