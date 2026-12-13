import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  Gamepad2,
  Mail,
  Monitor,
  UserRound,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import { SITE_INFO } from "@/config/gaming-data";

export const metadata: Metadata = {
  title: "My Account",
  description:
    "Manage your SSPIRE player profile, explore gaming zones, and plan your next session.",
};

const accountStats = [
  {
    icon: UserRound,
    label: "PLAYER PROFILE",
    value: "SSPIRE Player",
    note: "Your arena account",
  },
  {
    icon: CalendarCheck,
    label: "UPCOMING SESSIONS",
    value: "00",
    note: "No sessions booked yet",
  },
  {
    icon: Monitor,
    label: "FAVORITE ZONE",
    value: "Choose a zone",
    note: "Set it when you book",
  },
  {
    icon: Clock3,
    label: "ARENA HOURS",
    value: SITE_INFO.hours,
    note: SITE_INFO.hoursDetail,
  },
];

export default function DashboardPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="YOUR PLAYER HUB"
        titlePrefix="MY"
        titleAccent="ACCOUNT."
        description="Keep your SSPIRE sessions, favorite zones, and player details together in one place."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dashboard" }]}
        badge="PLAYER PROFILE"
        actions={
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-xl bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <CalendarCheck size={17} aria-hidden="true" />
            BOOK A SESSION
          </Link>
        }
      />

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-6 sm:space-y-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {accountStats.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.label}
                  className="rounded-2xl border border-white/[0.08] bg-deep-space/65 p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.17em] text-steel-gray sm:text-[10px]">
                      {card.label}
                    </span>
                    <Icon size={17} className="text-electric-cyan" aria-hidden="true" />
                  </div>
                  <p className="mt-4 break-words font-heading text-xl font-bold text-white sm:text-2xl">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-steel-gray">{card.note}</p>
                </article>
              );
            })}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
            <section className="rounded-2xl border border-white/[0.08] bg-deep-space/65 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.18em] text-electric-cyan sm:text-[10px]">
                    YOUR SCHEDULE
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
                    Upcoming sessions
                  </h2>
                </div>
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-1.5 rounded-md text-xs font-bold text-electric-cyan hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
                >
                  BOOK A STATION
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-7 rounded-2xl border border-dashed border-white/[0.12] bg-obsidian/45 px-5 py-10 text-center sm:px-8">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-electric-cyan/[0.07] text-electric-cyan">
                  <CalendarCheck size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">
                  No upcoming sessions yet
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-steel-gray">
                  Pick your zone and preferred time. The SSPIRE team will help
                  confirm availability and the current rate.
                </p>
                <Link
                  href="/booking"
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-[0.06em] text-obsidian transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  PLAN YOUR FIRST SESSION
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </section>

            <aside className="rounded-2xl border border-white/[0.08] bg-deep-space/65 p-6 sm:p-8">
              <p className="text-[9px] font-bold tracking-[0.18em] text-electric-cyan sm:text-[10px]">
                QUICK LINKS
              </p>
              <h2 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
                Make your next move
              </h2>
              <p className="mt-2 text-xs leading-6 text-steel-gray sm:text-sm">
                Browse the arena, find a game, or talk with the team about your
                visit.
              </p>

              <div className="mt-6 space-y-2.5">
                {[
                  {
                    href: "/gaming/rooms",
                    label: "Browse gaming zones",
                    icon: Gamepad2,
                  },
                  {
                    href: "/gaming/games",
                    label: "Explore the game library",
                    icon: Monitor,
                  },
                  {
                    href: `mailto:${SITE_INFO.email}`,
                    label: "Email the SSPIRE team",
                    icon: Mail,
                  },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.href}
                      href={action.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-obsidian/45 px-4 py-3.5 text-xs font-semibold text-white transition-colors hover:border-electric-cyan/30 hover:bg-obsidian/75 hover:text-electric-cyan sm:text-sm"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={16} className="text-electric-cyan" aria-hidden="true" />
                        {action.label}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
