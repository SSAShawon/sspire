import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gamepad2 } from "lucide-react";
import { GAMES_LIBRARY } from "@/config/gaming-data";

const featuredGames = GAMES_LIBRARY.slice(0, 8);

export default function PopularGames() {
  return (
    <section
      aria-labelledby="popular-games-title"
      className="relative overflow-hidden border-y border-white/[0.04] bg-deep-space/45 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="pointer-events-none absolute -left-48 top-24 h-96 w-96 rounded-full bg-neon-violet/[0.035] blur-[125px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-electric-cyan/80" />
              <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
                THE GAME LIBRARY
              </span>
            </div>
            <h2
              id="popular-games-title"
              className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
            >
              PICK YOUR
              <br />
              <span className="text-electric-cyan">NEXT ADVENTURE.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-steel-gray sm:text-base sm:leading-8">
            From competitive matches to story-driven worlds, there is always
            another reason to press play.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featuredGames.map((game, index) => (
            <article
              key={game.id}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian transition-all duration-300 hover:-translate-y-1 hover:border-electric-cyan/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={game.image}
                  alt={`${game.name} game artwork`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/5" />
                <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-obsidian/60 px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] text-white/90 backdrop-blur-md sm:left-4 sm:top-4 sm:text-[10px]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                  <p className="mb-1.5 text-[8px] font-bold tracking-[0.15em] text-electric-cyan sm:text-[9px]">
                    {game.genre}
                  </p>
                  <h3 className="min-h-10 font-heading text-sm font-bold leading-snug text-white sm:min-h-12 sm:text-lg">
                    {game.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {game.platforms.slice(0, 3).map((platform) => (
                      <span
                        key={platform}
                        className="rounded border border-white/15 bg-black/35 px-1.5 py-1 text-[8px] font-semibold tracking-wide text-white/80 backdrop-blur-sm sm:px-2 sm:text-[9px]"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/gaming/games?game=${encodeURIComponent(game.shortName)}`}
                    aria-label={`Explore ${game.name}`}
                    className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-[9px] font-bold tracking-[0.1em] text-white/75 transition-colors hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan sm:text-[10px]"
                  >
                    EXPLORE GAME
                    <ArrowUpRight
                      size={15}
                      className="text-electric-cyan transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/[0.08] bg-obsidian/65 p-5 sm:mt-11 sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-cyan/[0.08] text-electric-cyan">
              <Gamepad2 size={21} aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-white sm:text-lg">
                There is more to play.
              </h3>
              <p className="mt-1 text-xs leading-5 text-steel-gray sm:text-sm">
                Browse the full collection and find your next favorite.
              </p>
            </div>
          </div>
          <Link
            href="/gaming/games"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-[0.07em] text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:w-auto"
          >
            BROWSE GAME LIBRARY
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
