import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Navigation,
} from "lucide-react";
import { SITE_INFO } from "@/config/gaming-data";

export default function ContactLocation() {
  return (
    <section
      aria-labelledby="contact-location-title"
      className="relative overflow-hidden bg-obsidian px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-48 top-0 h-96 w-96 rounded-full bg-electric-cyan/[0.035] blur-[125px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-electric-cyan/80" />
            <span className="text-[10px] font-bold tracking-[0.22em] text-electric-cyan sm:text-xs">
              COME PLAY WITH US
            </span>
          </div>
          <h2
            id="contact-location-title"
            className="font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
          >
            SEE YOU IN
            <br />
            <span className="text-electric-cyan">KHULNA.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-steel-gray sm:text-base sm:leading-8">
            SSPIRE is getting ready to open in Khulna. Here is what we can
            share for now—more venue and contact details are on the way.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-5">
          <article className="relative isolate flex min-h-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-deep-space/70 p-6 sm:min-h-[420px] sm:p-8 lg:p-9">
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-30">
              <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-electric-cyan/15" />
              <div className="absolute -right-8 top-[-2rem] h-48 w-48 rounded-full border border-electric-cyan/15" />
              <div className="absolute right-0 top-1/2 h-px w-full bg-electric-cyan/10" />
              <div className="absolute right-[22%] top-0 h-full w-px bg-electric-cyan/10" />
            </div>

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-electric-cyan/20 bg-electric-cyan/[0.06] px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] text-electric-cyan sm:text-[10px]">
                <MapPin size={13} aria-hidden="true" />
                LOCATION PREVIEW
              </span>
              <h3 className="mt-8 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                {SITE_INFO.city}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-steel-gray">
                {SITE_INFO.addressNote} We will update this page as soon as the
                venue is confirmed.
              </p>
            </div>

            <div className="relative mt-8 flex flex-col gap-5 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-electric-cyan">
                  <Clock3 size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[9px] font-bold tracking-[0.15em] text-steel-gray sm:text-[10px]">
                    OPENING HOURS
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-white sm:text-lg">
                    {SITE_INFO.hours}
                  </p>
                  <p className="mt-1 text-xs text-steel-gray">
                    {SITE_INFO.hoursDetail}
                  </p>
                </div>
              </div>

              <Link
                href="https://www.google.com/maps/search/?api=1&query=Khulna%2C+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-bold text-white transition-colors hover:border-electric-cyan/35 hover:text-electric-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              >
                <Navigation size={15} aria-hidden="true" />
                VIEW KHULNA MAP
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="group flex min-h-[150px] flex-col justify-between rounded-2xl border border-white/[0.08] bg-deep-space/55 p-6 transition-colors hover:border-electric-cyan/30 hover:bg-deep-space/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan sm:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-cyan/[0.07] text-electric-cyan">
                <Mail size={20} aria-hidden="true" />
              </span>
              <span className="mt-6">
                <span className="block text-[9px] font-bold tracking-[0.16em] text-steel-gray sm:text-[10px]">
                  EMAIL SSPIRE
                </span>
                <span className="mt-1 flex items-center justify-between gap-3 font-heading text-base font-bold text-white sm:text-lg">
                  {SITE_INFO.email}
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-electric-cyan transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </span>
            </a>

            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[linear-gradient(145deg,rgba(17,27,45,0.82),rgba(8,13,24,0.9))] p-6 sm:col-span-2 sm:p-7 lg:col-span-1 lg:flex-row lg:items-center">
              <div>
                <p className="font-heading text-lg font-bold text-white">
                  Have a question?
                </p>
                <p className="mt-1 max-w-sm text-xs leading-6 text-steel-gray sm:text-sm">
                  Phone and WhatsApp details will be shared closer to launch.
                  Send us a message in the meantime.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-[0.05em] text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
              >
                CONTACT US
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
