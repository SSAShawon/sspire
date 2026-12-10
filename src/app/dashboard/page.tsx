import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  Gamepad2,
  Monitor,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "My Account",
  description:
    "Preview your SSPIRE player dashboard, upcoming bookings, favorite gaming zones, and account settings.",
};

const sampleBookings = [
  {
    id: "SSP-204810",
    zone: "Competitive PC Arena",
    station: "COMP-04",
    date: "Upcoming Launch Slot",
    time: "06:00 PM – 08:00 PM",
    status: "Preview",
  },
  {
    id: "SSP-198422",
    zone: "Console Arena",
    station: "PS5-02",
    date: "Weekend Session",
    time: "08:00 PM – 10:00 PM",
    status: "Preview",
  },
];

export default function DashboardPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="PLAYER DASHBOARD"
        titlePrefix="MY"
        titleAccent="ACCOUNT."
        description="Manage your upcoming gaming sessions, favorite zones, and SSPIRE player profile in one place."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard" },
        ]}
        badge="ACCOUNT PREVIEW"
        actions={
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white"
          >
            <CalendarCheck size={17} />
            NEW BOOKING
          </Link>
        }
      />

      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: UserRound,
                label: "PLAYER TIER",
                value: "Founding Member",
                note: "Pre-launch preview profile",
              },
              {
                icon: CalendarCheck,
                label: "ACTIVE BOOKINGS",
                value: "02",
                note: "Sample preview reservations",
              },
              {
                icon: Monitor,
                label: "FAVORITE ZONE",
                value: "PC Arena",
                note: "Competitive Gaming",
              },
              {
                icon: Clock3,
                label: "DAILY HOURS",
                value: "8 AM – 12 AM",
                note: "Khulna Arena Schedule",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-2xl border border-border-blue bg-deep-space/75 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-steel-gray">
                      {card.label}
                    </span>
                    <Icon size={18} className="text-electric-cyan" />
                  </div>
                  <p className="mt-4 font-heading text-2xl font-bold text-white">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-steel-gray">{card.note}</p>
                </div>
              );
            })}
          </div>

          {/* Bookings + Quick Actions */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-border-blue bg-deep-space/75 p-6 sm:p-7 lg:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-heading text-xl font-bold text-white">
                  Upcoming Sessions
                </h2>
                <Link
                  href="/booking"
                  className="text-xs font-bold text-electric-cyan hover:underline"
                >
                  + BOOK STATION
                </Link>
              </div>

              <div className="space-y-4">
                {sampleBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-border-blue bg-obsidian/70 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[10px] font-bold tracking-wider text-electric-cyan">
                          {booking.id}
                        </span>
                        <span className="rounded border border-border-blue px-2 py-0.5 text-[10px] font-semibold text-steel-gray">
                          {booking.station}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-heading text-lg font-bold text-white">
                        {booking.zone}
                      </h3>
                      <p className="mt-1 text-xs text-steel-gray">
                        {booking.date} · {booking.time}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-3 py-1 text-[10px] font-bold tracking-wider text-electric-cyan">
                      {booking.status.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-border-blue bg-deep-space/75 p-6 sm:p-7">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-electric-cyan/10 text-electric-cyan">
                  <ShieldCheck size={22} />
                </div>
                <h2 className="font-heading text-xl font-bold text-white">
                  Quick Navigation
                </h2>
                <p className="mt-2 text-xs leading-5 text-steel-gray">
                  Live database sync &amp; Better Auth login sessions will
                  connect here in the backend milestone.
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    href="/gaming/rooms"
                    className="flex items-center justify-between rounded-xl border border-border-blue bg-obsidian/70 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-electric-cyan hover:text-electric-cyan"
                  >
                    <span className="flex items-center gap-2.5">
                      <Gamepad2 size={16} className="text-electric-cyan" />
                      Browse Gaming Rooms
                    </span>
                    <ArrowRight size={15} />
                  </Link>

                  <Link
                    href="/gaming/games"
                    className="flex items-center justify-between rounded-xl border border-border-blue bg-obsidian/70 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-electric-cyan hover:text-electric-cyan"
                  >
                    <span className="flex items-center gap-2.5">
                      <Monitor size={16} className="text-electric-cyan" />
                      Explore Game Library
                    </span>
                    <ArrowRight size={15} />
                  </Link>

                  <Link
                    href="/login"
                    className="flex items-center justify-between rounded-xl border border-border-blue bg-obsidian/70 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-electric-cyan hover:text-electric-cyan"
                  >
                    <span className="flex items-center gap-2.5">
                      <UserRound size={16} className="text-electric-cyan" />
                      Switch Account / Login
                    </span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
