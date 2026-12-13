import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Monitor,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import { GAMING_ROOMS } from "@/config/gaming-data";
import { formatDuration, formatTaka, getPricingPlansForRoom } from "@/lib/pricing";

export function generateStaticParams() {
  return GAMING_ROOMS.map((room) => ({ id: room.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const room = GAMING_ROOMS.find((r) => r.id === id);

  if (!room) {
    return { title: "Room Not Found" };
  }

  return {
    title: room.name,
    description: room.description,
  };
}

export default async function GamingRoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = GAMING_ROOMS.find((r) => r.id === id);

  if (!room) {
    notFound();
  }

  const otherRooms = GAMING_ROOMS.filter((r) => r.id !== room.id).slice(0, 3);

  return (
    <PageShell>
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden border-b border-border-blue/70 px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pb-20">
        <Image
          src={room.image}
          alt={room.name}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/60" />

        <div className="mx-auto max-w-7xl">
          <Link
            href="/gaming/rooms"
            className="mb-8 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-steel-gray transition-colors hover:text-electric-cyan"
          >
            <ArrowLeft size={15} />
            BACK TO ALL GAMING ROOMS
          </Link>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-3 py-1 text-[10px] font-bold tracking-wider text-electric-cyan">
                  ROOM {room.id}
                </span>
                <span className="text-xs font-bold tracking-[0.25em] text-electric-cyan">
                  {room.category}
                </span>
              </div>

              <h1 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                {room.name}
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                {room.description} {room.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/booking?zone=${room.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-4 text-sm font-extrabold text-obsidian transition-all hover:bg-white"
              >
                <CalendarCheck size={17} />
                BOOK THIS ZONE
              </Link>
              <Link
                href="/gaming/pricing"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-electric-cyan hover:text-electric-cyan"
              >
                VIEW PRICING
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specs & Highlights */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          {/* Hardware / Specs */}
          <div className="rounded-2xl border border-border-blue bg-deep-space/70 p-7 lg:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric-cyan/10 text-electric-cyan">
                <Cpu size={20} />
              </div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Zone Specifications
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {room.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-border-blue/80 bg-obsidian/70 p-5"
                >
                  <p className="text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                    {spec.label}
                  </p>
                  <p className="mt-2 font-heading text-base font-bold text-white">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mb-4 mt-8 font-heading text-lg font-bold text-white">
              Zone Highlights
            </h3>
            <ul className="space-y-3">
              {room.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-steel-gray"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-electric-cyan"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stations Overview & Popular Titles */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border-blue bg-deep-space/70 p-7">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Monitor size={19} className="text-electric-cyan" />
                  <h2 className="font-heading text-lg font-bold text-white">
                    Stations ({room.setupCount})
                  </h2>
                </div>
                <span className="rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-2.5 py-1 text-[10px] font-bold text-electric-cyan">
                  {room.devices}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {room.stations.map((station) => (
                  <div
                    key={station.code}
                    className="rounded-lg border border-border-blue bg-obsidian/70 px-3 py-2.5"
                  >
                    <p className="font-heading text-xs font-bold text-white">
                      {station.code}
                    </p>
                    <p className="mt-0.5 text-[10px] text-electric-cyan">
                      {station.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border-blue bg-deep-space/70 p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <Gamepad2 size={19} className="text-electric-cyan" />
                <h2 className="font-heading text-lg font-bold text-white">
                  Popular Here
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {room.popularGames.map((title) => (
                  <Link
                    key={title}
                    href={`/gaming/games?game=${encodeURIComponent(title)}`}
                    className="rounded-lg border border-border-blue bg-obsidian/80 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-electric-cyan hover:text-electric-cyan"
                  >
                    {title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Published pricing */}
        <section className="mx-auto mt-16 max-w-7xl border-t border-border-blue/70 pt-14">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan">
                ROOM {room.id} RATES
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                Hourly &amp; package pricing
              </h2>
            </div>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-5 py-3 text-xs font-extrabold text-obsidian transition-colors hover:bg-white"
            >
              <CalendarCheck size={15} />
              COMPARE IN BOOKING
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {getPricingPlansForRoom(room.id).map((plan) => (
              <article
                key={plan.id}
                className="rounded-2xl border border-border-blue bg-deep-space/70 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.18em] text-electric-cyan">
                      {plan.unitLabel}
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-bold text-white">
                      {plan.label}
                    </h3>
                  </div>
                  <p className="font-heading text-2xl font-bold text-electric-cyan">
                    {formatTaka(plan.hourlyRate)}
                    <span className="ml-1 text-xs font-semibold text-steel-gray">
                      / hour
                    </span>
                  </p>
                </div>

                {plan.packages.length > 0 && (
                  <div className="mt-5 space-y-2 border-t border-border-blue/70 pt-4">
                    {plan.packages.map((sessionPackage) => (
                      <div
                        key={sessionPackage.id}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-steel-gray">
                          {formatDuration(sessionPackage.durationMinutes)} package
                        </span>
                        <span className="font-bold text-white">
                          {formatTaka(sessionPackage.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {room.id === "01" && (
                  <p className="mt-4 border-t border-border-blue/70 pt-4 text-xs leading-5 text-steel-gray">
                    Group rates: 5 PCs receive 5% off; all 10 PCs receive 10%
                    off. No group discount for other quantities. Package and
                    group discounts are not combined by default.
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-steel-gray">
            Prices are per station or setup. No tax is currently applied.
          </p>
        </section>

        {/* Other Rooms */}
        <div className="mx-auto mt-16 max-w-7xl border-t border-border-blue/70 pt-14">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold text-white">
              Explore Other Zones
            </h2>
            <Link
              href="/gaming/rooms"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-cyan hover:text-white"
            >
              VIEW ALL
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {otherRooms.map((item) => (
              <Link
                key={item.id}
                href={`/gaming/rooms/${item.id}`}
                className="group rounded-2xl border border-border-blue bg-deep-space/70 p-5 transition-all hover:border-electric-cyan/50 hover:bg-gaming-slate"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                  ROOM {item.id} · {item.devices}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-white group-hover:text-electric-cyan">
                  {item.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-steel-gray">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
