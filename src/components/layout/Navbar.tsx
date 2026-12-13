"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  Gamepad2,
  Home,
  Menu,
  Phone,
  UserRound,
  Utensils,
  Dumbbell,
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
        <Link
          href="/"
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
        </Link>

        <div className="hidden items-center gap-7 xl:flex">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={navLinkClass(pathname === "/")}
          >
            Home
          </Link>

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
            <span className="rounded-full border border-neon-violet/25 bg-neon-violet/[0.07] px-2 py-0.5 text-[8px] font-bold tracking-[0.1em] text-neon-violet">
              SOON
            </span>
          </Link>

          <Link
            href="/eats"
            aria-current={pathname === "/eats" ? "page" : undefined}
            className={navLinkClass(pathname === "/eats")}
          >
            <Utensils size={15} aria-hidden="true" />
            Eats
            <span className="rounded-full border border-neon-violet/25 bg-neon-violet/[0.07] px-2 py-0.5 text-[8px] font-bold tracking-[0.1em] text-neon-violet">
              SOON
            </span>
          </Link>

          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={navLinkClass(pathname === "/contact")}
          >
            <Phone size={15} aria-hidden="true" />
            Contact
          </Link>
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
            <Link
              href="/"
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
            </Link>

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
              <span className="ml-auto rounded-full border border-neon-violet/25 bg-neon-violet/[0.07] px-2 py-0.5 text-[9px] font-bold text-neon-violet">
                SOON
              </span>
            </Link>

            <Link
              href="/eats"
              onClick={closeMenus}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-steel-gray transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <Utensils size={18} aria-hidden="true" />
              Eats
              <span className="ml-auto rounded-full border border-neon-violet/25 bg-neon-violet/[0.07] px-2 py-0.5 text-[9px] font-bold text-neon-violet">
                SOON
              </span>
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
