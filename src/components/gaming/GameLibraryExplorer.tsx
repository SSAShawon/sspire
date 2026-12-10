"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Search,
  Users,
  X,
} from "lucide-react";
import { GAMES_LIBRARY } from "@/config/gaming-data";
import type { GameItem, Platform } from "@/types";

const platformOptions: ("ALL" | Platform)[] = [
  "ALL",
  "PC",
  "PS5",
  "XBOX",
  "SIM",
  "VR",
];

export default function GameLibraryExplorer() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("game") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [platform, setPlatform] = useState<"ALL" | Platform>("ALL");
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();

    return GAMES_LIBRARY.filter((game) => {
      const matchesPlatform =
        platform === "ALL" || game.platforms.includes(platform);
      const matchesQuery =
        !q ||
        game.name.toLowerCase().includes(q) ||
        game.shortName.toLowerCase().includes(q) ||
        game.genre.toLowerCase().includes(q);
      return matchesPlatform && matchesQuery;
    });
  }, [query, platform]);

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Search and Platform Filter */}
        <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-border-blue bg-deep-space/70 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-steel-gray"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games or genres..."
              className="w-full rounded-lg border border-border-blue bg-obsidian py-3 pl-11 pr-10 text-sm text-white placeholder:text-steel-gray/60 focus:border-electric-cyan focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-gray hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {platformOptions.map((item) => {
              const active = platform === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPlatform(item)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-bold tracking-wider transition-all ${
                    active
                      ? "border-electric-cyan bg-electric-cyan text-obsidian"
                      : "border-border-blue bg-obsidian/70 text-steel-gray hover:border-electric-cyan/50 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <div className="mb-6 flex items-center justify-between text-xs text-steel-gray">
          <p>
            Showing{" "}
            <span className="font-bold text-white">{filteredGames.length}</span>{" "}
            games
          </p>
          {(query || platform !== "ALL") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPlatform("ALL");
              }}
              className="font-bold text-electric-cyan hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Games Grid */}
        {filteredGames.length === 0 ? (
          <div className="rounded-2xl border border-border-blue bg-deep-space/60 p-12 text-center">
            <p className="font-heading text-xl font-bold text-white">
              No matching games found
            </p>
            <p className="mt-2 text-sm text-steel-gray">
              Try clearing your search or selecting a different platform filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGames.map((game) => (
              <article
                key={game.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-blue bg-deep-space/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric-cyan/50"
              >
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={game.image}
                    alt={`${game.name} cover`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/30 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-md border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                    {game.number}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                      {game.genre}
                    </p>
                    <h2 className="mt-1 font-heading text-xl font-bold text-white">
                      {game.name}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-6 text-steel-gray">
                    {game.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {game.platforms.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border-blue bg-obsidian px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-border-blue pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedGame(game)}
                      className="text-xs font-bold tracking-wider text-electric-cyan hover:text-white"
                    >
                      QUICK DETAILS
                    </button>

                    <Link
                      href={`/gaming/rooms/${game.recommendedRoomId}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-electric-cyan"
                    >
                      {game.recommendedRoomName}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Quick Detail Modal */}
      {selectedGame && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedGame.name}
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border-blue bg-deep-space shadow-2xl">
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedGame(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-obsidian/80 text-white hover:border-electric-cyan hover:text-electric-cyan"
            >
              <X size={18} />
            </button>

            <div className="relative h-56">
              <Image
                src={selectedGame.image}
                alt={selectedGame.name}
                fill
                sizes="512px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/30 to-transparent" />
            </div>

            <div className="p-6">
              <p className="text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                {selectedGame.genre}
              </p>
              <h3 className="mt-1 font-heading text-2xl font-bold text-white">
                {selectedGame.name}
              </h3>

              <p className="mt-3 text-sm leading-6 text-steel-gray">
                {selectedGame.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-border-blue bg-obsidian/70 p-4 text-xs">
                <div>
                  <p className="text-steel-gray">MODE</p>
                  <p className="mt-1 flex items-center gap-1.5 font-bold text-white">
                    <Users size={14} className="text-electric-cyan" />
                    {selectedGame.players}
                  </p>
                </div>
                <div>
                  <p className="text-steel-gray">BEST ZONE</p>
                  <p className="mt-1 font-bold text-white">
                    {selectedGame.recommendedRoomName}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/booking?game=${encodeURIComponent(selectedGame.name)}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-electric-cyan px-5 py-3 text-xs font-extrabold text-obsidian hover:bg-white"
                >
                  <CalendarCheck size={15} />
                  BOOK SESSION FOR THIS GAME
                </Link>
                <Link
                  href={`/gaming/rooms/${selectedGame.recommendedRoomId}`}
                  className="inline-flex items-center justify-center rounded-lg border border-border-blue px-4 py-3 text-xs font-bold text-white hover:border-electric-cyan hover:text-electric-cyan"
                >
                  VIEW ZONE
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
