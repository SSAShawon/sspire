"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Mail,
  Monitor,
  Sparkles,
  Users,
} from "lucide-react";
import { GAMING_ROOMS, SITE_INFO } from "@/config/gaming-data";

const timeSlots = [
  "08:00 AM",
  "10:00 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
  "08:00 PM",
  "10:00 PM",
];

const durations = [1, 2, 3, 4, 5];

function createBookingRef(values: {
  zoneSlug: string;
  date: string;
  timeSlot: string;
  playerName: string;
}): string {
  const seed = `${values.zoneSlug}-${values.date}-${values.timeSlot}-${values.playerName}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 900000;
  }
  return `SSP-${100000 + Math.abs(hash)}`;
}

const bookingSchema = z.object({
  zoneSlug: z.string().min(1, "Please select a gaming zone"),
  players: z.number().min(1).max(10),
  date: z.string().min(1, "Please select a date"),
  timeSlot: z.string().min(1, "Please select a time slot"),
  durationHours: z.number().min(1).max(8),
  playerName: z.string().min(2, "Enter your full name"),
  phone: z.string().min(6, "Enter a valid phone or WhatsApp number"),
  email: z.string().email("Enter a valid email address"),
  notes: z.string().optional(),
});

type BookingValues = z.infer<typeof bookingSchema>;

export default function BookingForm() {
  const searchParams = useSearchParams();
  const initialZoneParam = searchParams.get("zone") ?? "";
  const initialGameParam = searchParams.get("game") ?? "";

  const matchedZone =
    GAMING_ROOMS.find((r) => r.slug === initialZoneParam)?.slug ??
    GAMING_ROOMS[0].slug;

  const [confirmedBooking, setConfirmedBooking] = useState<
    (BookingValues & { bookingRef: string }) | null
  >(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      zoneSlug: matchedZone,
      players: 1,
      date: "",
      timeSlot: "06:00 PM",
      durationHours: 2,
      playerName: "",
      phone: "",
      email: "",
      notes: initialGameParam ? `Preferred game: ${initialGameParam}` : "",
    },
  });

  const selectedZoneSlug = useWatch({ control, name: "zoneSlug" });
  const selectedTimeSlot = useWatch({ control, name: "timeSlot" });
  const selectedDuration = useWatch({ control, name: "durationHours" });
  const selectedPlayers = useWatch({ control, name: "players" });
  const selectedDate = useWatch({ control, name: "date" });

  const selectedRoom =
    GAMING_ROOMS.find((r) => r.slug === selectedZoneSlug) ?? GAMING_ROOMS[0];

  const onSubmit = async (values: BookingValues) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const bookingRef = createBookingRef(values);
    setConfirmedBooking({ ...values, bookingRef });
    toast.success("Session request ready. Email SSPIRE to confirm.");
  };

  if (confirmedBooking) {
    return (
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-2xl rounded-2xl border border-electric-cyan/40 bg-deep-space/90 p-8 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-electric-cyan/30 bg-electric-cyan/10 text-electric-cyan">
            <CheckCircle2 size={32} />
          </div>

          <span className="mt-6 inline-block text-xs font-bold tracking-[0.25em] text-electric-cyan">
            SESSION REQUEST SUMMARY
          </span>

          <h2 className="mt-2 font-heading text-3xl font-bold text-white">
            Your session is ready to confirm.
          </h2>

          <p className="mt-3 text-sm leading-6 text-steel-gray">
            Reference{" "}
            <span className="font-bold text-white">
              {confirmedBooking.bookingRef}
            </span>{" "}
            is ready. Email the SSPIRE team with this reference to confirm
            station availability and current rates.
          </p>

          <div className="mt-7 grid gap-3 rounded-xl border border-border-blue bg-obsidian/80 p-5 text-left text-xs sm:grid-cols-2">
            <div>
              <p className="text-steel-gray">ZONE</p>
              <p className="mt-1 font-bold text-white">{selectedRoom.name}</p>
            </div>
            <div>
              <p className="text-steel-gray">DATE &amp; TIME</p>
              <p className="mt-1 font-bold text-white">
                {confirmedBooking.date} · {confirmedBooking.timeSlot}
              </p>
            </div>
            <div>
              <p className="text-steel-gray">DURATION &amp; PLAYERS</p>
              <p className="mt-1 font-bold text-white">
                {confirmedBooking.durationHours}h · {confirmedBooking.players}{" "}
                {confirmedBooking.players === 1 ? "Player" : "Players"}
              </p>
            </div>
            <div>
              <p className="text-steel-gray">CONTACT</p>
              <p className="mt-1 font-bold text-white">
                {confirmedBooking.playerName} ({confirmedBooking.phone})
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`mailto:${SITE_INFO.email}?subject=Session%20availability%20request`}
              className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-3 text-sm font-bold text-obsidian transition-colors hover:bg-white"
            >
              <Mail size={16} aria-hidden="true" />
              EMAIL TO CONFIRM
            </Link>
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="rounded-lg border border-border-blue px-6 py-3 text-sm font-bold text-white hover:border-electric-cyan hover:text-electric-cyan"
            >
              BOOK ANOTHER SESSION
            </button>
            <Link
              href="/gaming/rooms"
              className="rounded-lg border border-border-blue px-6 py-3 text-sm font-bold text-white hover:border-electric-cyan hover:text-electric-cyan"
            >
              EXPLORE ROOMS
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-8 rounded-2xl border border-border-blue bg-deep-space/75 p-6 sm:p-8 lg:col-span-2"
        >
          {/* Step 1: Select Zone */}
          <div>
            <h2 className="font-heading text-xl font-bold text-white">
              1. Choose Your Gaming Zone
            </h2>
            <p className="mt-1 text-xs text-steel-gray">
              Pick from our 5 dedicated arenas across 23 setups.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {GAMING_ROOMS.map((room) => {
                const active = selectedZoneSlug === room.slug;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() =>
                      setValue("zoneSlug", room.slug, { shouldValidate: true })
                    }
                    className={`rounded-xl border p-4 text-left transition-all ${
                      active
                        ? "border-electric-cyan bg-electric-cyan/10"
                        : "border-border-blue bg-obsidian/70 hover:border-electric-cyan/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-[0.2em] text-electric-cyan">
                        ROOM {room.id}
                      </span>
                      <span className="text-[11px] font-semibold text-steel-gray">
                        {room.devices}
                      </span>
                    </div>
                    <p className="mt-1.5 font-heading text-base font-bold text-white">
                      {room.name}
                    </p>
                  </button>
                );
              })}
            </div>
            {errors.zoneSlug && (
              <p className="mt-2 text-xs text-alert">
                {errors.zoneSlug.message}
              </p>
            )}
          </div>

          {/* Step 2: Date, Time & Duration */}
          <div className="border-t border-border-blue/70 pt-7">
            <h2 className="font-heading text-xl font-bold text-white">
              2. Schedule &amp; Duration
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
                >
                  SESSION DATE
                </label>
                <input
                  id="booking-date"
                  type="date"
                  {...register("date")}
                  className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white focus:border-electric-cyan focus:outline-none"
                />
                {errors.date && (
                  <p className="mt-1.5 text-xs text-alert">
                    {errors.date.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-players"
                  className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
                >
                  NUMBER OF PLAYERS (MAX {selectedRoom.setupCount})
                </label>
                <input
                  id="booking-players"
                  type="number"
                  min={1}
                  max={selectedRoom.setupCount}
                  {...register("players", { valueAsNumber: true })}
                  className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white focus:border-electric-cyan focus:outline-none"
                />
                {errors.players && (
                  <p className="mt-1.5 text-xs text-alert">
                    {errors.players.message}
                  </p>
                )}
              </div>
            </div>

            {/* Time Slots */}
            <div className="mt-5">
              <span className="mb-2.5 block text-xs font-bold tracking-wider text-steel-gray">
                START TIME ({SITE_INFO.hours})
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {timeSlots.map((slot) => {
                  const active = selectedTimeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() =>
                        setValue("timeSlot", slot, { shouldValidate: true })
                      }
                      className={`rounded-lg border px-3 py-2.5 text-xs font-bold transition-all ${
                        active
                          ? "border-electric-cyan bg-electric-cyan text-obsidian"
                          : "border-border-blue bg-obsidian/70 text-steel-gray hover:border-electric-cyan/50 hover:text-white"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Duration */}
            <div className="mt-5">
              <span className="mb-2.5 block text-xs font-bold tracking-wider text-steel-gray">
                DURATION (HOURS)
              </span>
              <div className="flex flex-wrap gap-2.5">
                {durations.map((hrs) => {
                  const active = selectedDuration === hrs;
                  return (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() =>
                        setValue("durationHours", hrs, {
                          shouldValidate: true,
                        })
                      }
                      className={`rounded-lg border px-4 py-2.5 text-xs font-bold transition-all ${
                        active
                          ? "border-electric-cyan bg-electric-cyan text-obsidian"
                          : "border-border-blue bg-obsidian/70 text-steel-gray hover:border-electric-cyan/50 hover:text-white"
                      }`}
                    >
                      {hrs} {hrs === 1 ? "Hour" : "Hours"}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 3: Player Info */}
          <div className="border-t border-border-blue/70 pt-7">
            <h2 className="font-heading text-xl font-bold text-white">
              3. Player Details
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="player-name"
                  className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
                >
                  FULL NAME
                </label>
                <input
                  id="player-name"
                  type="text"
                  placeholder="Your name or gamer tag"
                  {...register("playerName")}
                  className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
                />
                {errors.playerName && (
                  <p className="mt-1.5 text-xs text-alert">
                    {errors.playerName.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="player-phone"
                  className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
                >
                  PHONE / WHATSAPP
                </label>
                <input
                  id="player-phone"
                  type="tel"
                  placeholder="+880 1XXX-XXXXXX"
                  {...register("phone")}
                  className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-alert">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="player-email"
                className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
              >
                EMAIL ADDRESS
              </label>
              <input
                id="player-email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="booking-notes"
                className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
              >
                GAME / SETUP PREFERENCE (OPTIONAL)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                placeholder="e.g., Pre-install VALORANT, 5 linked PCs side-by-side..."
                {...register("notes")}
                className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-electric-cyan px-6 py-4 text-sm font-extrabold tracking-wide text-obsidian transition-all hover:bg-white disabled:opacity-60"
          >
            <CalendarCheck size={18} />
            {isSubmitting ? "SUBMITTING REQUEST..." : "REQUEST SESSION BOOKING"}
          </button>
        </form>

        {/* Live Summary Sidebar */}
        <aside className="space-y-6">
          <div className="sticky top-28 rounded-2xl border border-electric-cyan/30 bg-deep-space/90 p-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-electric-cyan">
              <Sparkles size={15} />
              SESSION SUMMARY
            </div>

            <h3 className="mt-3 font-heading text-2xl font-bold text-white">
              {selectedRoom.name}
            </h3>
            <p className="mt-1 text-xs text-steel-gray">
              {selectedRoom.category} · {selectedRoom.devices}
            </p>

            <div className="mt-6 space-y-3 border-t border-border-blue pt-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-steel-gray">
                  <Monitor size={15} className="text-electric-cyan" />
                  Zone
                </span>
                <span className="font-semibold text-white">
                  Room {selectedRoom.id}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-steel-gray">
                  <CalendarCheck size={15} className="text-electric-cyan" />
                  Date
                </span>
                <span className="font-semibold text-white">
                  {selectedDate || "Select a date"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-steel-gray">
                  <Clock3 size={15} className="text-electric-cyan" />
                  Time &amp; Length
                </span>
                <span className="font-semibold text-white">
                  {selectedTimeSlot} ({selectedDuration}h)
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-steel-gray">
                  <Users size={15} className="text-electric-cyan" />
                  Players
                </span>
                <span className="font-semibold text-white">
                  {selectedPlayers}{" "}
                  {selectedPlayers === 1 ? "Player" : "Players"}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-border-blue bg-obsidian/80 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold tracking-wider text-steel-gray">
                  CURRENT RATE
                </span>
                <span className="rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-2.5 py-0.5 text-[10px] font-bold text-electric-cyan">
                  ASK AT RECEPTION
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-steel-gray">
                Rates vary by setup. Ask at reception or email {SITE_INFO.email}
                for current prices and final availability.
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-steel-gray">
              <Gamepad2 size={15} className="text-electric-cyan" />
              <span>
                Need zone details?{" "}
                <Link
                  href={`/gaming/rooms/${selectedRoom.id}`}
                  className="font-bold text-electric-cyan hover:underline"
                >
                  Inspect Room {selectedRoom.id}
                </Link>
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
