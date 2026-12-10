"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  X,
  Gamepad2,
  Dumbbell,
  Utensils,
  UserRound,
  Home,
  Phone,
} from "lucide-react";

const gamingLinks = [
  { label: "Gaming Overview", href: "/gaming" },
  { label: "Gaming Rooms", href: "/gaming/rooms" },
  { label: "Game Library", href: "/gaming/games" },
  { label: "Pricing", href: "/gaming/pricing" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gamingOpen, setGamingOpen] = useState(false);

  const pathname = usePathname();

  const closeMenu = () => {
    setMobileOpen(false);
    setGamingOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border-blue/60 bg-obsidian/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/main-logo.png"
            alt="SSPIRE Logo"
            width={220}
            height={70}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          <Link
            href="/"
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "text-electric-cyan"
                : "text-steel-gray hover:text-electric-cyan"
            }`}
          >
            Home
          </Link>

          {/* Gaming Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                pathname.startsWith("/gaming") ||
                pathname.startsWith("/games") ||
                pathname === "/pricing"
                  ? "text-electric-cyan"
                  : "text-steel-gray hover:text-electric-cyan"
              }`}
            >
              <Gamepad2 size={17} />
              Gaming
              <ChevronDown
                size={15}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </button>

            <div className="invisible absolute left-0 top-full w-56 translate-y-3 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-xl border border-border-blue bg-deep-space p-2 shadow-2xl">
                {gamingLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-4 py-3 text-sm text-steel-gray transition-colors hover:bg-gaming-slate hover:text-electric-cyan"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/fit"
            className="flex items-center gap-1.5 text-sm font-medium text-steel-gray transition-colors hover:text-white"
          >
            <Dumbbell size={16} />
            Fit
            <span className="rounded-full border border-neon-violet/30 bg-neon-violet/10 px-2 py-0.5 text-[9px] font-semibold text-neon-violet">
              SOON
            </span>
          </Link>

          <Link
            href="/eats"
            className="flex items-center gap-1.5 text-sm font-medium text-steel-gray transition-colors hover:text-white"
          >
            <Utensils size={16} />
            Eats
            <span className="rounded-full border border-neon-violet/30 bg-neon-violet/10 px-2 py-0.5 text-[9px] font-semibold text-neon-violet">
              SOON
            </span>
          </Link>

          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors ${
              pathname === "/contact"
                ? "text-electric-cyan"
                : "text-steel-gray hover:text-electric-cyan"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Desktop Login */}
        <div className="hidden lg:block">
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-lg border border-electric-cyan/40 bg-electric-cyan/10 px-5 py-2.5 text-sm font-semibold text-electric-cyan transition-all hover:bg-electric-cyan hover:text-obsidian"
          >
            <UserRound size={17} />
            Login / Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-blue text-white transition-colors hover:border-electric-cyan hover:text-electric-cyan lg:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation Panel */}
      <div
        className={`overflow-hidden border-t border-border-blue/50 bg-deep-space transition-all duration-300 ease-in-out lg:hidden ${
          mobileOpen
            ? "max-h-[650px] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1440px] space-y-2 px-5 py-5 sm:px-8">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gaming-slate hover:text-electric-cyan"
          >
            <Home size={18} />
            Home
          </Link>

          {/* Mobile Gaming Dropdown */}
          <div>
            <button
              type="button"
              onClick={() => setGamingOpen(!gamingOpen)}
              aria-expanded={gamingOpen}
              className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gaming-slate hover:text-electric-cyan"
            >
              <span className="flex items-center gap-3">
                <Gamepad2 size={18} />
                Gaming
              </span>

              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  gamingOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ${
                gamingOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="ml-10 mt-1 space-y-1 border-l border-border-blue pl-4">
                  {gamingLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className={`block rounded-lg px-4 py-3 text-sm transition-colors ${
                        pathname === item.href
                          ? "bg-electric-cyan/10 text-electric-cyan"
                          : "text-steel-gray hover:bg-gaming-slate hover:text-electric-cyan"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/fit"
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-steel-gray transition-colors hover:bg-gaming-slate hover:text-white"
          >
            <Dumbbell size={18} />
            Fit
            <span className="ml-auto rounded-full border border-neon-violet/30 bg-neon-violet/10 px-2 py-0.5 text-[9px] font-semibold text-neon-violet">
              SOON
            </span>
          </Link>

          <Link
            href="/eats"
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-steel-gray transition-colors hover:bg-gaming-slate hover:text-white"
          >
            <Utensils size={18} />
            Eats
            <span className="ml-auto rounded-full border border-neon-violet/30 bg-neon-violet/10 px-2 py-0.5 text-[9px] font-semibold text-neon-violet">
              SOON
            </span>
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-steel-gray transition-colors hover:bg-gaming-slate hover:text-electric-cyan"
          >
            <Phone size={18} />
            Contact
          </Link>

          <div className="border-t border-border-blue pt-4">
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg border border-electric-cyan/40 bg-electric-cyan/10 px-5 py-3 text-sm font-semibold text-electric-cyan transition-all hover:bg-electric-cyan hover:text-obsidian"
            >
              <UserRound size={18} />
              Login / Register
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
