import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  Check,
  Clock3,
  Gamepad2,
  Glasses,
  Joystick,
  Monitor,
  Sparkles,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import { PRICING_CATEGORIES } from "@/config/gaming-data";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore SSPIRE gaming station pricing categories across Gaming PC, PlayStation 5, Xbox, Racing Simulator, and VR Gaming.",
};

function getCategoryIcon(slug: string) {
  switch (slug) {
    case "playstation-5":
      return Gamepad2;
    case "xbox":
      return Joystick;
    case "racing-simulator":
      return CarFront;
    case "vr-gaming":
      return Glasses;
    default:
      return Monitor;
  }
}

const sessionFormats = [
  {
    title: "Hourly Play",
    tag: "FLEXIBLE SESSIONS",
    description:
      "Pay per hour on your chosen station — ideal for quick ranked matches or solo story sessions.",
    status: "Rates Coming Soon",
  },
  {
    title: "Squad & Group Passes",
    tag: "5V5 & PARTY",
    description:
      "Reserve multiple linked PCs or console lounges together for custom lobbies, scrims, and friend nights.",
    status: "Bundles Coming Soon",
  },
  {
    title: "SSPIRE Membership",
    tag: "FREQUENT PLAYERS",
    description:
      "Priority station booking, member-only hours, and bonus play credits for regular gamers.",
    status: "Tiers Coming Soon",
  },
];

export default function GamingPricingPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="SIMPLE & TRANSPARENT"
        titlePrefix="EXPERIENCE"
        titleAccent="PRICING."
        description="Every SSPIRE experience is categorized clearly by hardware and zone. Official hourly rates and launch packages will be published right before opening."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gaming", href: "/gaming" },
          { label: "Pricing" },
        ]}
        badge="LAUNCH RATES COMING SOON"
        actions={
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white"
          >
            <CalendarCheck size={17} />
            RESERVE EARLY ACCESS
          </Link>
        }
      />

      {/* Category Cards */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRICING_CATEGORIES.map((category) => {
              const Icon = getCategoryIcon(category.slug);

              return (
                <article
                  key={category.number}
                  className="group flex flex-col justify-between rounded-2xl border border-border-blue bg-deep-space/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-electric-cyan/50 hover:bg-gaming-slate"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-electric-cyan/20 bg-electric-cyan/10 text-electric-cyan transition-all group-hover:bg-electric-cyan group-hover:text-obsidian">
                        <Icon size={25} strokeWidth={1.7} />
                      </div>
                      <span className="font-heading text-sm font-semibold text-steel-gray/50">
                        / {category.number}
                      </span>
                    </div>

                    <h2 className="mt-7 font-heading text-2xl font-bold text-white">
                      {category.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-steel-gray">
                      {category.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs font-medium text-white">
                      <Clock3 size={14} className="text-electric-cyan" />
                      <span>{category.devices}</span>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-border-blue/70 pt-5">
                      {category.includedFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs text-steel-gray"
                        >
                          <Check
                            size={15}
                            className="mt-0.5 shrink-0 text-electric-cyan"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-border-blue pt-5">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-steel-gray">
                      HOURLY PRICING
                    </span>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="font-heading text-xl font-bold text-electric-cyan">
                        {category.hourlyStatus}
                      </span>
                      <Link
                        href={`/gaming/rooms/${category.roomId}`}
                        className="inline-flex items-center gap-1 rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-electric-cyan transition-colors hover:bg-electric-cyan hover:text-obsidian"
                      >
                        VIEW ZONE
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Session Passes */}
      <section className="border-t border-border-blue/60 bg-deep-space/30 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-9 bg-electric-cyan" />
              <span className="text-xs font-bold tracking-[0.28em] text-electric-cyan">
                SESSION FORMATS
              </span>
            </div>
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
              WAYS TO <span className="text-electric-cyan">PLAY.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {sessionFormats.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border-blue bg-obsidian/70 p-6"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                  {item.tag}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-steel-gray">
                  {item.description}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-neon-violet/30 bg-neon-violet/10 px-3 py-1 text-[10px] font-bold tracking-wider text-neon-violet">
                  <Sparkles size={12} />
                  {item.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
