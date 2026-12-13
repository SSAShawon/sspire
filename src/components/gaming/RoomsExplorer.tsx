"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CarFront,
  Gamepad2,
  Glasses,
  Monitor,
  CalendarCheck,
} from "lucide-react";
import { GAMING_ROOMS } from "@/config/gaming-data";
import { formatDuration, formatTaka, getPricingPlansForRoom } from "@/lib/pricing";
import type { RoomFilterCategory } from "@/types";

const filterTabs: { label: string; value: RoomFilterCategory }[] = [
  { label: "All Zones (5)", value: "ALL" },
  { label: "PC Arenas", value: "PC" },
  { label: "Console", value: "CONSOLE" },
  { label: "Racing Sim", value: "SIM" },
  { label: "VR Zone", value: "VR" },
];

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

export default function RoomsExplorer() {
  const [activeFilter, setActiveFilter] = useState<RoomFilterCategory>("ALL");

  const filteredRooms =
    activeFilter === "ALL"
      ? GAMING_ROOMS
      : GAMING_ROOMS.filter((room) => room.filterGroup === activeFilter);

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Filter Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border-blue/70 pb-6">
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  className={`rounded-lg border px-4 py-2.5 text-xs font-bold tracking-wider transition-all ${
                    active
                      ? "border-electric-cyan bg-electric-cyan text-obsidian"
                      : "border-border-blue bg-deep-space/70 text-steel-gray hover:border-electric-cyan/50 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-steel-gray">
            Showing{" "}
            <span className="font-bold text-white">{filteredRooms.length}</span>{" "}
            of {GAMING_ROOMS.length} gaming zones
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((room) => {
            const Icon = getRoomIcon(room.filterGroup);

            return (
              <article
                key={room.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-border-blue bg-deep-space/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric-cyan/50 ${
                  activeFilter === "ALL" && room.featured ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    activeFilter === "ALL" && room.featured
                      ? "h-64 sm:h-80"
                      : "h-60"
                  }`}
                >
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes={
                      activeFilter === "ALL" && room.featured
                        ? "(max-width: 768px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/25 to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-obsidian/70 px-3 py-1.5 backdrop-blur-md">
                    <span className="text-[10px] font-bold tracking-wider text-electric-cyan">
                      ROOM {room.id}
                    </span>
                  </div>

                  <div className="absolute right-5 top-5 rounded-lg border border-white/15 bg-obsidian/70 p-2.5 backdrop-blur-md">
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="mb-1.5 text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                      {room.category}
                    </p>
                    <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                      {room.name}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-6 text-steel-gray">
                    {room.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-border-blue/70 pt-4">
                    {room.specs.slice(0, 2).map((spec) => (
                      <li
                        key={spec.label}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="font-semibold text-steel-gray">
                          {spec.label}
                        </span>
                        <span className="font-medium text-white">
                          {spec.value}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 space-y-2 rounded-xl border border-electric-cyan/15 bg-obsidian/55 p-4">
                    {getPricingPlansForRoom(room.id).map((plan) => (
                      <div
                        key={plan.id}
                        className="flex flex-wrap items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-steel-gray">
                          {plan.label} · {plan.unitLabel}
                        </span>
                        <span className="font-bold text-electric-cyan">
                          {formatTaka(plan.hourlyRate)}/hr
                          {plan.packages.length > 0 && (
                            <span className="ml-2 font-medium text-white">
                              {plan.packages
                                .map(
                                  (sessionPackage) =>
                                    `${formatDuration(sessionPackage.durationMinutes)} ${formatTaka(sessionPackage.price)}`,
                                )
                                .join(" · ")}
                            </span>
                          )}
                        </span>
                      </div>
                    ))}
                    {room.id === "01" && (
                      <p className="border-t border-border-blue/60 pt-2 text-[10px] leading-4 text-steel-gray">
                        5-PC team: 5% off · Full room: 10% off
                      </p>
                    )}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border-blue pt-5">
                    <Link
                      href={`/booking?zone=${room.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-electric-cyan/40 bg-electric-cyan/10 px-4 py-2 text-xs font-bold text-electric-cyan transition-all hover:bg-electric-cyan hover:text-obsidian"
                    >
                      <CalendarCheck size={14} />
                      BOOK ZONE
                    </Link>

                    <Link
                      href={`/gaming/rooms/${room.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-white transition-colors hover:text-electric-cyan"
                    >
                      EXPLORE ROOM
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
