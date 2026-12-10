
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Monitor,
  Gamepad2,
  CarFront,
  Glasses,
  Users,
  ArrowRight,
} from "lucide-react";

const rooms = [
  {
    id: "01",
    name: "Competitive PC Arena",
    category: "COMPETITIVE GAMING",
    description:
      "Experience high-performance competitive gaming with premium PC setups built for serious players.",
    image: "/images/rooms/competitive-pc-arena.jpg",
    devices: "10 Gaming PCs",
    icon: Monitor,
    featured: true,
  },
  {
    id: "02",
    name: "Individual PC Zone",
    category: "PERSONAL GAMING",
    description:
      "Your own dedicated gaming space with powerful hardware and an immersive personal setup.",
    image: "/images/rooms/individual-pc-zone.jpg",
    devices: "5 Gaming PCs",
    icon: Monitor,
  },
  {
    id: "03",
    name: "Console Arena",
    category: "CONSOLE GAMING",
    description:
      "Enjoy console gaming with PlayStation 5 and Xbox setups in a premium lounge environment.",
    image: "/images/rooms/console-arena.jpg",
    devices: "3 PS5 + 2 Xbox",
    icon: Gamepad2,
  },
  {
    id: "04",
    name: "Racing Simulator Zone",
    category: "SIMULATION GAMING",
    description:
      "Feel every turn and acceleration with dedicated racing cockpits and immersive controls.",
    image: "/images/rooms/racing-simulator.jpg",
    devices: "2 Racing Setups",
    icon: CarFront,
  },
  {
    id: "05",
    name: "VR Zone",
    category: "IMMERSIVE GAMING",
    description:
      "Step into another world and experience gaming through immersive virtual reality.",
    image: "/images/rooms/vr-zone.jpg",
    devices: "1 VR Setup",
    icon: Glasses,
  },
];

export default function GamingRooms() {
  return (
    <section className="relative overflow-hidden bg-obsidian px-5 py-24 sm:px-8 lg:px-12 lg:py-32">

      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-electric-cyan/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">

          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-electric-cyan" />
              <span className="text-xs font-bold tracking-[0.25em] text-electric-cyan">
                EXPLORE OUR GAMING ZONES
              </span>
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              FIND YOUR
              <br />
              <span className="text-electric-cyan">PLAYGROUND.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-steel-gray sm:text-base">
              Five unique gaming zones. One ultimate destination.
              Discover the perfect setup for every kind of gamer.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10">
              <Users className="h-6 w-6 text-electric-cyan" />
            </div>

            <div>
              <p className="font-heading text-2xl font-bold text-white">
                23
              </p>
              <p className="text-xs text-steel-gray">
                Gaming Stations & Setups
              </p>
            </div>
          </div>
        </div>

        {/* Room Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {rooms.map((room) => {
            const Icon = room.icon;

            return (
              <article
                key={room.id}
                className={`group relative overflow-hidden rounded-2xl border border-border-blue/70 bg-deep-space transition-all duration-300 hover:-translate-y-2 hover:border-electric-cyan/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] ${
                  room.featured ? "lg:col-span-2" : ""
                }`}
              >

                {/* Image */}
                <div
                  className={`relative overflow-hidden ${
                    room.featured ? "h-64 sm:h-80" : "h-60"
                  }`}
                >
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes={
                      room.featured
                        ? "(max-width: 768px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/20 to-transparent" />

                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-obsidian/60 px-3 py-2 backdrop-blur-md">
                    <span className="text-[10px] font-bold tracking-wider text-electric-cyan">
                      ROOM {room.id}
                    </span>
                  </div>

                  <div className="absolute right-5 top-5 rounded-lg border border-white/15 bg-obsidian/60 p-2.5 backdrop-blur-md">
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  <div className="absolute bottom-5 left-5">
                    <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                      {room.category}
                    </p>

                    <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                      {room.name}
                    </h3>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <p className="min-h-[72px] text-sm leading-6 text-steel-gray">
                    {room.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-blue pt-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-white">
                      <Icon className="h-4 w-4 text-electric-cyan" />
                      {room.devices}
                    </div>

                    <Link
                      href={`/gaming/rooms/${room.id}`}
                      className="group/link flex items-center gap-2 text-xs font-bold tracking-wide text-electric-cyan transition-colors hover:text-white"
                    >
                      EXPLORE ROOM
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/gaming/rooms"
            className="group flex items-center gap-3 rounded-lg border border-border-blue bg-gaming-slate/50 px-7 py-4 text-sm font-bold text-white transition-all hover:border-electric-cyan hover:bg-electric-cyan/10 hover:text-electric-cyan"
          >
            EXPLORE ALL GAMING ROOMS
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
