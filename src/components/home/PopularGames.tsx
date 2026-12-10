
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gamepad2 } from "lucide-react";

const games = [
  {
    name: "Grand Theft Auto V",
    shortName: "GTA V",
    genre: "ACTION · OPEN WORLD",
    platforms: ["PC", "PS5", "XBOX"],
    image: "/images/games/gta-v.jpg",
    number: "01",
  },
  {
    name: "Red Dead Redemption 2",
    shortName: "RDR2",
    genre: "ACTION · ADVENTURE",
    platforms: ["PC", "PS5", "XBOX"],
    image: "/images/games/red-dead-redemption-2.jpg",
    number: "02",
  },
  {
    name: "Call of Duty: Modern Warfare III",
    shortName: "MODERN WARFARE III",
    genre: "FPS · MULTIPLAYER",
    platforms: ["PC", "PS5", "XBOX"],
    image: "/images/games/modern-warfare-3.jpg",
    number: "03",
  },
  {
    name: "EA SPORTS FC 26",
    shortName: "FC 26",
    genre: "SPORTS · FOOTBALL",
    platforms: ["PC", "PS5", "XBOX"],
    image: "/images/games/fc-26.jpg",
    number: "04",
  },
  {
    name: "God of War Ragnarök",
    shortName: "GOD OF WAR",
    genre: "ACTION · ADVENTURE",
    platforms: ["PC", "PS5"],
    image: "/images/games/god-of-war-ragnarok.jpg",
    number: "05",
  },
  {
    name: "Forza Horizon 5",
    shortName: "FORZA HORIZON 5",
    genre: "RACING · OPEN WORLD",
    platforms: ["PC", "XBOX", "PS5"],
    image: "/images/games/forza-horizon-5.jpg",
    number: "06",
  },
  {
    name: "Mortal Kombat 1",
    shortName: "MORTAL KOMBAT",
    genre: "FIGHTING · ACTION",
    platforms: ["PC", "PS5", "XBOX"],
    image: "/images/games/mortal-kombat-1.jpg",
    number: "07",
  },
  {
    name: "VALORANT",
    shortName: "VALORANT",
    genre: "TACTICAL FPS",
    platforms: ["PC"],
    image: "/images/games/valorant.jpg",
    number: "08",
  },
];

export default function PopularGames() {
  return (
    <section className="relative overflow-hidden bg-deep-space px-5 py-24 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-neon-violet/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-electric-cyan" />
              <span className="text-xs font-bold tracking-[0.3em] text-electric-cyan">
                GAME COLLECTION
              </span>
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              PLAY YOUR
              <br />
              <span className="text-electric-cyan">FAVORITES.</span>
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm leading-7 text-steel-gray sm:text-base">
              From intense competitive battles to unforgettable adventures,
              discover games worth playing at SSPIRE.
            </p>
          </div>
        </div>

        {/* Game collection */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {games.map((game) => (
            <article
              key={game.number}
              className="group relative overflow-hidden rounded-2xl border border-border-blue bg-obsidian transition-all duration-300 hover:-translate-y-2 hover:border-electric-cyan/50"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={game.image}
                  alt={`${game.name} game cover`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

                <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                  {game.number}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="mb-2 text-[9px] font-bold tracking-[0.18em] text-electric-cyan sm:text-[10px]">
                    {game.genre}
                  </p>

                  <h3 className="font-heading text-base font-bold leading-snug text-white sm:text-xl">
                    {game.name}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {game.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded border border-white/15 bg-black/40 px-2 py-1 text-[9px] font-semibold tracking-wider text-white/80 backdrop-blur-sm"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/gaming/games?game=${encodeURIComponent(game.shortName)}`}
                    className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 transition-colors hover:text-electric-cyan"
                  >
                    <span className="text-[10px] font-bold tracking-widest text-white/70 transition-colors group-hover:text-white">
                      EXPLORE GAME
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-electric-cyan transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-border-blue bg-obsidian/70 p-6 sm:flex-row sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric-cyan/10 text-electric-cyan">
              <Gamepad2 size={25} />
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                Looking for more games?
              </h3>
              <p className="mt-1 text-sm text-steel-gray">
                Explore our complete gaming collection.
              </p>
            </div>
          </div>

          <Link
            href="/gaming/games"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-bold text-obsidian transition-all duration-300 hover:bg-white sm:w-auto"
          >
            EXPLORE GAME LIBRARY
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
