import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import { SITE_INFO } from "@/config/gaming-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find SSPIRE in Khulna, Bangladesh, check our daily opening hours, or send us a message.",
};

const infoCards = [
  {
    icon: MapPin,
    label: "OUR LOCATION",
    value: SITE_INFO.city,
    detail: SITE_INFO.addressNote,
  },
  {
    icon: Clock3,
    label: "OPENING HOURS",
    value: SITE_INFO.hours,
    detail: SITE_INFO.hoursDetail,
  },
  {
    icon: Phone,
    label: "PHONE NUMBER",
    value: SITE_INFO.phone,
    detail: "Our contact number will be available soon.",
  },
  {
    icon: MessageCircle,
    label: "WHATSAPP",
    value: SITE_INFO.whatsapp,
    detail: "WhatsApp support will be available soon.",
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="FIND YOUR WAY TO SSPIRE"
        titlePrefix="GET IN"
        titleAccent="TOUCH."
        description="Have questions about our gaming zones, private bookings, or upcoming launch in Khulna? Reach out or preview our location details below."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          {/* Info Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {infoCards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border-blue bg-deep-space/70 p-6 transition-colors hover:border-electric-cyan/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan">
                    <Icon size={22} />
                  </div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-steel-gray">
                    {item.label}
                  </p>
                  <h2 className="mt-2 font-heading text-lg font-bold text-white">
                    {item.value}
                  </h2>
                  <p className="mt-1.5 text-xs leading-5 text-steel-gray">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Contact Form + Map Card */}
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-blue bg-deep-space p-8 lg:col-span-2">
              <div className="pointer-events-none absolute inset-0 opacity-25">
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-cyan/30" />
                <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-cyan/30" />
                <div className="absolute left-0 top-1/2 h-px w-full bg-electric-cyan/20" />
                <div className="absolute left-1/2 top-0 h-full w-px bg-electric-cyan/20" />
              </div>

              <div className="relative">
                <span className="text-xs font-bold tracking-[0.22em] text-electric-cyan">
                  LOCATION PREVIEW
                </span>
                <h3 className="mt-4 font-heading text-3xl font-bold text-white">
                  {SITE_INFO.city}
                </h3>
                <p className="mt-3 text-sm leading-6 text-steel-gray">
                  SSPIRE is opening in Khulna with 5 dedicated gaming zones and
                  23 stations. Exact street address and landmark directions will
                  be updated here soon.
                </p>
              </div>

              <Link
                href="https://www.google.com/maps/search/?api=1&query=Khulna%2C+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-10 inline-flex items-center justify-center gap-2 rounded-lg border border-electric-cyan/40 bg-electric-cyan/10 px-5 py-3.5 text-sm font-bold text-electric-cyan transition-all hover:bg-electric-cyan hover:text-obsidian"
              >
                <Navigation size={16} />
                OPEN KHULNA ON MAPS
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
