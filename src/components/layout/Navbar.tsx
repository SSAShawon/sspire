"use client";

import { useState } from "react";
import Link from "next/link";
import HomeLink from "@/components/ui/HomeLink";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  Dumbbell,
  Gamepad2,
  Home,
  Info,
  Map,
  Menu,
  Phone,
  Sparkles,
  UserRound,
  Utensils,
  X,
} from "lucide-react";

const gamingLinks = [
  { label: "Gaming overview", href: "/gaming" },
  { label: "Gaming rooms", href: "/gaming/rooms" },
  { label: "Game library", href: "/gaming/games" },
  { label: "Pricing", href: "/gaming/pricing" },
];

const navLinkClass = (active: boolean) =>
  `inline-flex items-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan ${
    active ? "text-electric-cyan" : "text-steel-gray hover:text-white"
  }`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gamingOpen, setGamingOpen] = useState(false);
  const pathname = usePathname();

  const closeMenus = () => {
    setMobileOpen(false);
    setGamingOpen(false);
  };

  const isGamingActive =
    pathname.startsWith("/gaming") ||
    pathname.startsWith("/games") ||
    pathname === "/pricing";

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-obsidian/90 shadow-[0_8px_32px_rgba(0,0,0,0.14)] backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12"
      >
        <HomeLink
          onClick={closeMenus}
          aria-label="SSPIRE home"
          className="flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
        >
          <Image
            src="/images/main-logo.png"
            alt="SSPIRE"
            width={220}
            height={110}
            priority
            className="h-11 w-auto object-contain sm:h-12"
          />
        </HomeLink>

        <a
          href="https://sspire-live.vercel.app/"
          onClick={closeMenus}
          aria-label="Open the interactive 3D map"
          className="ml-auto mr-2 inline-flex h-10 items-center gap-1.5 rounded-full border border-electric-cyan/35 bg-[linear-gradient(120deg,rgba(99,229,255,0.14),rgba(168,121,255,0.17))] px-2.5 text-[10px] font-extrabold tracking-[0.08em] text-white shadow-[0_0_16px_rgba(99,229,255,0.16)] transition-all hover:border-electric-cyan/80 hover:shadow-[0_0_24px_rgba(99,229,255,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan xl:hidden"
        >
          <Map size={14} className="text-electric-cyan" aria-hidden="true" />
          <span>3D MAP</span>
          <ArrowUpRight size={11} className="text-electric-cyan" aria-hidden="true" />
        </a>

        <div className="hidden items-center gap-7 xl:flex">
          <HomeLink
            aria-current={pathname === "/" ? "page" : undefined}
            className={navLinkClass(pathname === "/")}
          >
            Home
          </HomeLink>

          <div
            className="relative"
            onMouseEnter={() => setGamingOpen(true)}
            onMouseLeave={() => setGamingOpen(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setGamingOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={gamingOpen}
              aria-haspopup="true"
              aria-controls="desktop-gaming-menu"
              onFocus={() => setGamingOpen(true)}
              onClick={() => setGamingOpen(true)}
              className={`${navLinkClass(isGamingActive)} py-3`}
            >
              <Gamepad2 size={16} aria-hidden="true" />
              Gaming
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${gamingOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <div
              id="desktop-gaming-menu"
              className={`absolute left-0 top-full z-20 w-60 pt-2 transition-all duration-200 ${
                gamingOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-2 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-border-blue bg-deep-space p-2 shadow-[0_18px_50px_rgba(0,0,0,0.4)]">
                {gamingLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setGamingOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan ${
                      pathname === item.href
                        ? "bg-electric-cyan/[0.08] text-electric-cyan"
                        : "text-steel-gray hover:bg-gaming-slate hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/fit"
            aria-current={pathname === "/fit" ? "page" : undefined}
            className={navLinkClass(pathname === "/fit")}
          >
            <Dumbbell size={15} aria-hidden="true" />
            Fit
          </Link>

          <Link
            href="/eats"
            aria-current={pathname === "/eats" ? "page" : undefined}
            className={navLinkClass(pathname === "/eats")}
          >
            <Utensils size={15} aria-hidden="true" />
            Eats
          </Link>

          <Link
            href="/#about"
            className={navLinkClass(false)}
          >
            <Info size={15} aria-hidden="true" />
            About
          </Link>

          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={navLinkClass(pathname === "/contact")}
          >
            <Phone size={15} aria-hidden="true" />
            Contact
          </Link>

          <a
            href="https://sspire-live.vercel.app/"
            aria-label="Explore SSPIRE in the interactive 3D map"
            title="Explore SSPIRE in 3D"
            className="group inline-flex items-center gap-2 rounded-full border border-electric-cyan/35 bg-[linear-gradient(120deg,rgba(99,229,255,0.14),rgba(168,121,255,0.17))] px-3.5 py-2 text-[11px] font-extrabold tracking-[0.1em] text-white shadow-[0_0_18px_rgba(99,229,255,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-cyan/80 hover:shadow-[0_0_26px_rgba(99,229,255,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            <span className="relative inline-flex text-electric-cyan">
              <Map size={15} aria-hidden="true" />
              <Sparkles
                size={8}
                className="absolute -right-1 -top-1 text-neon-violet"
                aria-hidden="true"
              />
            </span>
            <span>3D MAP</span>
            <ArrowUpRight
              size={12}
              className="text-electric-cyan transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href="/login"
            aria-current={pathname === "/login" ? "page" : undefined}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-steel-gray transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            <UserRound size={16} aria-hidden="true" />
            Account
          </Link>
          <Link
            href="/booking"
            className="group inline-flex items-center gap-2 rounded-xl bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-[0.08em] text-obsidian transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
          >
            BOOK A SESSION
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((isOpen) => !isOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-electric-cyan/50 hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan xl:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.07] bg-obsidian/98 px-5 py-4 shadow-2xl backdrop-blur-xl sm:px-8 xl:hidden"
        >
          <div className="mx-auto max-w-[1440px] space-y-1">
            <HomeLink
              onClick={closeMenus}
              aria-current={pathname === "/" ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm transition-colors ${
                pathname === "/"
                  ? "bg-electric-cyan/[0.08] text-electric-cyan"
                  : "text-white hover:bg-white/[0.04]"
              }`}
            >
              <Home size={18} aria-hidden="true" />
              Home
            </HomeLink>

            <a
              href="https://sspire-live.vercel.app/"
              onClick={closeMenus}
              aria-label="Explore SSPIRE in the interactive 3D map"
              className="group relative my-2 flex items-center gap-3 overflow-hidden rounded-2xl border border-electric-cyan/25 bg-[linear-gradient(110deg,rgba(99,229,255,0.12),rgba(168,121,255,0.15))] p-3.5 shadow-[0_0_22px_rgba(99,229,255,0.12)] transition-all duration-300 hover:border-electric-cyan/60 hover:shadow-[0_0_28px_rgba(99,229,255,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
            >
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric-cyan/25 bg-electric-cyan/10 text-electric-cyan shadow-[0_0_14px_rgba(99,229,255,0.12)]">
                <Map size={20} aria-hidden="true" />
                <Sparkles
                  size={9}
                  className="absolute right-1 top-1 text-neon-violet"
                  aria-hidden="true"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-white">
                  Explore the 3D Map
                  <span className="rounded-full border border-electric-cyan/25 bg-electric-cyan/10 px-2 py-0.5 text-[8px] font-extrabold tracking-[0.14em] text-electric-cyan">
                    INTERACTIVE
                  </span>
                </span>
                <span className="mt-0.5 block text-[10px] leading-4 text-steel-gray">
                  Open SSPIRE&apos;s 3D venue experience
                </span>
              </span>
              <ArrowUpRight
                size={17}
                className="shrink-0 text-electric-cyan transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <div>
              <button
                type="button"
                aria-expanded={gamingOpen}
                aria-controls="mobile-gaming-links"
                onClick={() => setGamingOpen((isOpen) => !isOpen)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm transition-colors ${
                  isGamingActive
                    ? "bg-electric-cyan/[0.08] text-electric-cyan"
                    : "text-white hover:bg-white/[0.04]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Gamepad2 size={18} aria-hidden="true" />
                  Gaming
                </span>
                <ChevronDown
                  size={17}
                  className={`transition-transform ${gamingOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {gamingOpen && (
                <div
                  id="mobile-gaming-links"
                  className="ml-6 mt-1 space-y-1 border-l border-border-blue pl-3"
                >
                  {gamingLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`block rounded-lg px-4 py-3 text-sm transition-colors ${
                        pathname === item.href
                          ? "text-electric-cyan"
                          : "text-steel-gray hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/fit"
              onClick={closeMenus}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-steel-gray transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <Dumbbell size={18} aria-hidden="true" />
              Fit
            </Link>

            <Link
              href="/eats"
              onClick={closeMenus}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-steel-gray transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <Utensils size={18} aria-hidden="true" />
              Eats
            </Link>

            <Link
              href="/#about"
              onClick={closeMenus}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-steel-gray transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <Info size={18} aria-hidden="true" />
              About
            </Link>

            <Link
              href="/contact"
              onClick={closeMenus}
              aria-current={pathname === "/contact" ? "page" : undefined}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-steel-gray transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <Phone size={18} aria-hidden="true" />
              Contact
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4">
              <Link
                href="/login"
                onClick={closeMenus}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/25"
              >
                <UserRound size={17} aria-hidden="true" />
                Account
              </Link>
              <Link
                href="/booking"
                onClick={closeMenus}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric-cyan px-4 py-3.5 text-sm font-extrabold text-obsidian transition-colors hover:bg-white"
              >
                <CalendarCheck size={17} aria-hidden="true" />
                Book a session
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
