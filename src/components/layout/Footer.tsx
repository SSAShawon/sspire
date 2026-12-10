
import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  MapPin,
  Clock3,
  ArrowUpRight,
  Gamepad2,
} from "lucide-react";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Gaming", href: "/gaming" },
  { label: "Pricing", href: "/gaming/pricing" },
  { label: "Contact", href: "/contact" },
];

const gamingLinks = [
  { label: "Gaming Rooms", href: "/gaming/rooms" },
  { label: "Game Library", href: "/gaming/games" },
  { label: "Book a Session", href: "/booking" },
  { label: "My Account", href: "/dashboard" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-blue bg-[#060A13] px-5 pt-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/main-logo.png"
                alt="SSPIRE Logo"
                width={280}
                height={90}
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-steel-gray">
              Enter the next level of gaming. Experience premium gaming
              setups, immersive environments and unforgettable moments
              at SSPIRE.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-electric-cyan/20 bg-electric-cyan/5 px-4 py-2 text-xs font-semibold text-electric-cyan">
              <Gamepad2 size={15} />
              PREMIUM GAMING EXPERIENCE
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold tracking-wider text-white">
              QUICK LINKS
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-steel-gray transition-colors hover:text-electric-cyan"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Gaming */}
          <div>
            <h3 className="font-heading text-sm font-bold tracking-wider text-white">
              GAMING
            </h3>

            <ul className="mt-6 space-y-4">
              {gamingLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-steel-gray transition-colors hover:text-electric-cyan"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold tracking-wider text-white">
              FIND US
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-electric-cyan"
                />
                <div>
                  <p className="text-sm font-medium text-white">
                    Khulna, Bangladesh
                  </p>
                  <p className="mt-1 text-xs text-steel-gray">
                    Exact address coming soon
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock3
                  size={18}
                  className="mt-0.5 shrink-0 text-electric-cyan"
                />
                <div>
                  <p className="text-sm font-medium text-white">
                    8:00 AM – 12:00 AM
                  </p>
                  <p className="mt-1 text-xs text-steel-gray">
                    Open every day
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border-blue py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-steel-gray">
            © <CopyrightYear /> SSPIRE. All rights reserved.
          </p>

          <p className="text-xs text-steel-gray">
            POWERED BY PASSION. BUILT FOR GAMERS.
          </p>
        </div>
      </div>
    </footer>
  );
}
