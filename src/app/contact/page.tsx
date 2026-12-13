import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  Clock3,
  Mail,
  MapPin,
  Navigation,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import { SITE_INFO } from "@/config/gaming-data";

export const metadata: Metadata = {
  title: "Contact SSPIRE",
  description:
    "Contact SSPIRE in Khulna, check daily hours, ask about current rates, or plan a gaming session.",
};

const mapHref = "https://www.google.com/maps/search/?api=1&query=Khulna%2C+Bangladesh";

const infoCards = [
  {
    icon: MapPin,
    label: "OUR LOCATION",
    value: SITE_INFO.city,
    detail: "Email us for directions to the arena.",
    href: mapHref,
    external: true,
  },
  {
    icon: Clock3,
    label: "OPENING HOURS",
    value: SITE_INFO.hours,
    detail: SITE_INFO.hoursDetail,
    href: undefined,
    external: false,
  },
  {
    icon: Mail,
    label: "EMAIL SSPIRE",
    value: SITE_INFO.email,
    detail: "Questions about rates, groups, or your visit? Send us a note.",
    href: `mailto:${SITE_INFO.email}`,
    external: true,
  },
  {
    icon: CalendarCheck,
    label: "BOOK A SESSION",
    value: "Reserve a gaming station",
    detail: "Choose a zone and request a time that works for you.",
    href: "/booking",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="WE ARE HERE TO HELP"
        titlePrefix="GET IN"
        titleAccent="TOUCH."
        description="Questions about hours, group sessions, or current rates? Contact the SSPIRE team or plan your visit in Khulna."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        badge="OPEN DAILY"
      />

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {infoCards.map((item) => {
              const Icon = item.icon;
              const cardClass =
                "group rounded-2xl border border-white/[0.08] bg-deep-space/65 p-5 transition-all hover:border-electric-cyan/30 hover:bg-deep-space/90 sm:p-6";
              const content = (
                <>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-electric-cyan/[0.07] text-electric-cyan transition-colors group-hover:bg-electric-cyan group-hover:text-obsidian">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <p className="text-[9px] font-bold tracking-[0.18em] text-steel-gray sm:text-[10px]">
                    {item.label}
                  </p>
                  <h2 className="mt-2 break-words font-heading text-base font-bold text-white sm:text-lg">
                    {item.value}
                  </h2>
                  <p className="mt-1.5 text-xs leading-5 text-steel-gray">
                    {item.detail}
                  </p>
                </>
              );

              return item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={`${cardClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan`}
                >
                  {content}
                </Link>
              ) : (
                <article key={item.label} className={cardClass}>
                  {content}
                </article>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            <aside className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-deep-space/75 p-7 sm:p-8 lg:col-span-2">
              <div className="pointer-events-none absolute inset-0 opacity-25">
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-cyan/25" />
                <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-cyan/25" />
                <div className="absolute left-0 top-1/2 h-px w-full bg-electric-cyan/15" />
                <div className="absolute left-1/2 top-0 h-full w-px bg-electric-cyan/15" />
              </div>

              <div className="relative">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-electric-cyan">
                  <MapPin size={14} aria-hidden="true" />
                  SSPIRE · KHULNA
                </span>
                <h2 className="mt-5 font-heading text-3xl font-bold text-white">
                  {SITE_INFO.city}
                </h2>
                <p className="mt-3 text-sm leading-6 text-steel-gray">
                  Visit us for PC, console, racing simulator, and VR gaming.
                  Email our team if you need directions to the arena.
                </p>
                <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-obsidian/55 p-4">
                  <Clock3 size={18} className="shrink-0 text-electric-cyan" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-white">{SITE_INFO.hours}</p>
                    <p className="mt-1 text-[10px] text-steel-gray">{SITE_INFO.hoursDetail}</p>
                  </div>
                </div>
              </div>

              <Link
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-xl border border-electric-cyan/30 bg-electric-cyan/[0.06] px-5 py-3.5 text-xs font-bold tracking-[0.06em] text-electric-cyan transition-colors hover:bg-electric-cyan hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              >
                <Navigation size={15} aria-hidden="true" />
                VIEW KHULNA MAP
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
