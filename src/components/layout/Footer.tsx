import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import HomeLink from "@/components/ui/HomeLink";
import { SITE_INFO } from "@/config/gaming-data";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Gamepad2,
  Mail,
  MapPin,
} from "lucide-react";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Gaming overview", href: "/gaming" },
  { label: "Gaming rooms", href: "/gaming/rooms" },
  { label: "Game library", href: "/gaming/games" },
  { label: "SSPIRE Fit", href: "/fit" },
  { label: "SSPIRE Eats", href: "/eats" },
  { label: "About SSPIRE", href: "/#about" },
];

const playerLinks = [
  { label: "Pricing", href: "/gaming/pricing" },
  { label: "Book a session", href: "/booking" },
  { label: "My account", href: "/dashboard" },
  { label: "Contact", href: "/contact" },
];

const footerLinkClass =
  "group inline-flex items-center gap-2 text-sm text-steel-gray transition-colors hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#060A13] px-5 pt-14 sm:px-8 sm:pt-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/[0.07] pb-11 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.75fr_1fr] lg:gap-12 lg:pb-14">
          <div>
            <HomeLink
              aria-label="SSPIRE home"
              className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
            >
              <Image
                src="/images/main-logo.png"
                alt="SSPIRE"
                width={200}
                height={100}
                className="h-11 w-auto object-contain"
              />
            </HomeLink>
            <p className="mt-4 max-w-sm text-sm leading-7 text-steel-gray">
              A premium gaming destination for squads, solo players, and everyone
              in between. Find your next session in Khulna.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-electric-cyan/15 bg-electric-cyan/[0.05] px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] text-electric-cyan sm:text-[10px]">
              <Gamepad2 size={13} aria-hidden="true" />
              5 ZONES · 23 SETUPS
            </span>
          </div>

          <nav aria-label="Explore SSPIRE">
            <h2 className="font-heading text-xs font-bold tracking-[0.15em] text-white">
              EXPLORE
            </h2>
            <ul className="mt-5 space-y-3.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  {link.href === "/" ? (
                    <HomeLink className={footerLinkClass}>
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </HomeLink>
                  ) : (
                    <Link href={link.href} className={footerLinkClass}>
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Player links">
            <h2 className="font-heading text-xs font-bold tracking-[0.15em] text-white">
              PLAYER LINKS
            </h2>
            <ul className="mt-5 space-y-3.5">
              {playerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-heading text-xs font-bold tracking-[0.15em] text-white">
              FIND SSPIRE
            </h2>
            <div className="mt-5 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-electric-cyan"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-white">
                    Khulna, Bangladesh
                  </p>
                  <p className="mt-1 text-xs leading-5 text-steel-gray">
                    Email us for directions
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0 text-electric-cyan"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-white">EMAIL SSPIRE</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="mt-1 inline-block break-all text-xs text-steel-gray transition-colors hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3
                  size={17}
                  className="mt-0.5 shrink-0 text-electric-cyan"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-white">
                    8:00 AM – 12:00 AM
                  </p>
                  <p className="mt-1 text-xs text-steel-gray">Every day</p>
                </div>
              </div>
            </div>
            <Link
              href="/booking"
              className="group mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-electric-cyan transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
            >
              PLAN YOUR SESSION
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] text-steel-gray">
            © <CopyrightYear /> SSPIRE. All rights reserved.
          </p>
          <p className="text-[10px] font-semibold tracking-[0.12em] text-steel-gray/75">
            POWERED BY PASSION. BUILT FOR GAMERS.
          </p>
        </div>
      </div>
    </footer>
  );
}
