
import Link from "next/link";
import {
  MapPin,
  Clock3,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Navigation,
  Map,
} from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    label: "OUR LOCATION",
    value: "Khulna, Bangladesh",
    detail: "Exact address will be announced soon.",
  },
  {
    icon: Clock3,
    label: "OPENING HOURS",
    value: "8:00 AM – 12:00 AM",
    detail: "Open every day · 16 hours",
  },
  {
    icon: Phone,
    label: "PHONE NUMBER",
    value: "Coming Soon",
    detail: "Our contact number will be available soon.",
  },
  {
    icon: MessageCircle,
    label: "WHATSAPP",
    value: "Coming Soon",
    detail: "WhatsApp support will be available soon.",
  },
];

export default function ContactLocation() {
  return (
    <section className="relative overflow-hidden bg-obsidian px-5 py-24 sm:px-8 lg:px-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-electric-cyan/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-electric-cyan" />
            <span className="text-xs font-bold tracking-[0.3em] text-electric-cyan">
              FIND YOUR WAY TO SSPIRE
            </span>
          </div>

          <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            YOUR NEXT GAME
            <br />
            <span className="text-electric-cyan">STARTS HERE.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-steel-gray sm:text-base">
            Get ready for an extraordinary gaming experience.
            Find us in Khulna and stay connected with SSPIRE.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Contact information */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="group rounded-2xl border border-border-blue bg-deep-space/70 p-6 transition-all duration-300 hover:border-electric-cyan/40 hover:bg-gaming-slate"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan transition-all duration-300 group-hover:bg-electric-cyan group-hover:text-obsidian">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="text-[10px] font-bold tracking-[0.2em] text-steel-gray">
                    {item.label}
                  </span>

                  <h3 className="mt-2 font-heading text-lg font-bold text-white">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-steel-gray">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Location card */}
          <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-border-blue bg-deep-space p-7 sm:p-8 lg:col-span-2">
            <div className="pointer-events-none absolute inset-0 opacity-30">
              <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-cyan/20" />
              <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-cyan/20" />
              <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-cyan/20" />
              <div className="absolute left-0 top-1/2 h-px w-full bg-electric-cyan/20" />
              <div className="absolute left-1/2 top-0 h-full w-px bg-electric-cyan/20" />
            </div>

            <div className="relative">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-electric-cyan">
                <Map size={16} />
                LOCATION PREVIEW
              </div>

              <div className="mt-14 flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-electric-cyan/30 bg-electric-cyan/10 text-electric-cyan shadow-[0_0_35px_rgba(99,229,255,0.15)]">
                  <MapPin size={30} />
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold text-white">
                  Khulna, Bangladesh
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-6 text-steel-gray">
                  SSPIRE is coming to Khulna. Exact cafe location will be
                  announced soon.
                </p>
              </div>
            </div>

            <Link
              href="https://www.google.com/maps/search/?api=1&query=Khulna%2C+Bangladesh"
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-10 inline-flex items-center justify-center gap-3 rounded-lg border border-electric-cyan/30 bg-electric-cyan/5 px-5 py-3.5 text-sm font-bold text-electric-cyan transition-all duration-300 hover:bg-electric-cyan hover:text-obsidian"
            >
              <Navigation size={17} />
              EXPLORE KHULNA ON MAPS
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-border-blue bg-deep-space/60 p-6 sm:flex-row sm:p-8">
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Have questions? Let&apos;s connect.
            </h3>
            <p className="mt-2 text-sm text-steel-gray">
              More contact information will be available soon.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-bold text-obsidian transition-all duration-300 hover:bg-white sm:w-auto"
          >
            CONTACT SSPIRE
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
