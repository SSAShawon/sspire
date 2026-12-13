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
import {
  calculateHourlyQuote,
  calculatePackageQuote,
  formatDuration,
  formatTaka,
  getAvailableDurations,
  getGroupDiscountPercent,
  getPackageForDuration,
  getPricingPlan,
  getPricingPlansForRoom,
  type PricingMode,
} from "@/lib/pricing";
import type { PricingStationType } from "@/types";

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

const bookingSchema = z.object({
  zoneSlug: z.string().min(1, "Please select a gaming zone"),
  stationType: z.enum(["PC", "PS5", "XBOX", "SIM", "VR"]),
  stationCount: z.number().int().min(1).max(10),
  players: z.number().int().min(1).max(10),
  date: z.string().min(1, "Please select a date"),
  timeSlot: z.string().min(1, "Please select a time slot"),
  durationMinutes: z.number().int().min(30).max(300),
  pricingMode: z.enum(["hourly", "package"]),
  playerName: z.string().min(2, "Enter your full name"),
  phone: z.string().min(6, "Enter a valid phone or WhatsApp number"),
  email: z.string().email("Enter a valid email address"),
  notes: z.string().optional(),
});

type BookingValues = z.infer<typeof bookingSchema>;
type ConfirmedBooking = BookingValues & {
  bookingRef: string;
  estimatedTotal: number;
  planLabel: string;
};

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

function getDefaultPricingMode(
  roomId: string,
  stationType: PricingStationType,
): { durationMinutes: number; pricingMode: PricingMode } {
  const plan = getPricingPlan(roomId, stationType);
  const firstPackage = plan.packages[0];

  return firstPackage
    ? { durationMinutes: firstPackage.durationMinutes, pricingMode: "package" }
    : { durationMinutes: 60, pricingMode: "hourly" };
}

export default function BookingForm() {
  const searchParams = useSearchParams();
  const initialZoneParam = searchParams.get("zone") ?? "";
  const initialGameParam = searchParams.get("game") ?? "";

  const initialRoom =
    GAMING_ROOMS.find((room) => room.slug === initialZoneParam) ??
    GAMING_ROOMS[0];
  const initialPlan = getPricingPlansForRoom(initialRoom.id)[0];
  const initialSession = getDefaultPricingMode(
    initialRoom.id,
    initialPlan.stationType,
  );

  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedBooking | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      zoneSlug: initialRoom.slug,
      stationType: initialPlan.stationType,
      stationCount: 1,
      players: 1,
      date: "",
      timeSlot: "06:00 PM",
      durationMinutes: initialSession.durationMinutes,
      pricingMode: initialSession.pricingMode,
      playerName: "",
      phone: "",
      email: "",
      notes: initialGameParam ? `Preferred game: ${initialGameParam}` : "",
    },
  });

  const selectedZoneSlug = useWatch({ control, name: "zoneSlug" });
  const selectedStationType = useWatch({ control, name: "stationType" });
  const selectedStationCount = useWatch({ control, name: "stationCount" });
  const selectedTimeSlot = useWatch({ control, name: "timeSlot" });
  const selectedDuration = useWatch({ control, name: "durationMinutes" });
  const selectedPricingMode = useWatch({ control, name: "pricingMode" });
  const selectedPlayers = useWatch({ control, name: "players" });
  const selectedDate = useWatch({ control, name: "date" });

  const selectedRoom =
    GAMING_ROOMS.find((room) => room.slug === selectedZoneSlug) ?? initialRoom;
  const selectedRoomPlans = getPricingPlansForRoom(selectedRoom.id);
  const selectedPlan =
    selectedRoomPlans.find((plan) => plan.stationType === selectedStationType) ??
    selectedRoomPlans[0];
  const selectedPackage = getPackageForDuration(selectedPlan, selectedDuration);
  const hourlyQuote = calculateHourlyQuote(
    selectedPlan,
    selectedDuration,
    selectedStationCount,
  );
  const packageQuote = selectedPackage
    ? calculatePackageQuote(
        selectedPlan,
        selectedPackage,
        selectedStationCount,
      )
    : null;
  const selectedQuote =
    selectedPricingMode === "package" && packageQuote
      ? packageQuote
      : hourlyQuote;
  const groupDiscountPercent = getGroupDiscountPercent(
    selectedPlan,
    selectedStationCount,
  );
  const canSelectHourly = selectedDuration >= 60;

  const setSessionDuration = (durationMinutes: number) => {
    const sessionPackage = getPackageForDuration(selectedPlan, durationMinutes);
    setValue("durationMinutes", durationMinutes, { shouldValidate: true });
    setValue("pricingMode", sessionPackage ? "package" : "hourly", {
      shouldValidate: true,
    });
  };

  const selectRoom = (roomSlug: string) => {
    const room = GAMING_ROOMS.find((item) => item.slug === roomSlug);
    if (!room) return;

    const plan = getPricingPlansForRoom(room.id)[0];
    const session = getDefaultPricingMode(room.id, plan.stationType);
    setValue("zoneSlug", room.slug, { shouldValidate: true });
    setValue("stationType", plan.stationType, { shouldValidate: true });
    setValue("stationCount", 1, { shouldValidate: true });
    setValue("durationMinutes", session.durationMinutes, {
      shouldValidate: true,
    });
    setValue("pricingMode", session.pricingMode, { shouldValidate: true });
    setValue("players", 1, { shouldValidate: true });
  };

  const selectStationType = (stationType: PricingStationType) => {
    const session = getDefaultPricingMode(selectedRoom.id, stationType);
    setValue("stationType", stationType, { shouldValidate: true });
    setValue("stationCount", 1, { shouldValidate: true });
    setValue("durationMinutes", session.durationMinutes, {
      shouldValidate: true,
    });
    setValue("pricingMode", session.pricingMode, { shouldValidate: true });
  };

  const onSubmit = async (values: BookingValues) => {
    const room = GAMING_ROOMS.find((item) => item.slug === values.zoneSlug);
    if (!room) {
      toast.error("Please select a valid gaming zone.");
      return;
    }

    const plan = getPricingPlan(room.id, values.stationType);
    if (values.stationCount > plan.stationCount) {
      toast.error(`This selection has up to ${plan.stationCount} stations.`);
      return;
    }

    const sessionPackage = getPackageForDuration(plan, values.durationMinutes);
    if (values.pricingMode === "package" && !sessionPackage) {
      toast.error("That package is no longer available for this duration.");
      return;
    }
    if (values.durationMinutes < 60 && values.pricingMode !== "package") {
      toast.error("Sessions under one hour use the listed package price.");
      return;
    }

    const quote =
      values.pricingMode === "package" && sessionPackage
        ? calculatePackageQuote(plan, sessionPackage, values.stationCount)
        : calculateHourlyQuote(plan, values.durationMinutes, values.stationCount);

    await new Promise((resolve) => setTimeout(resolve, 350));
    setConfirmedBooking({
      ...values,
      bookingRef: createBookingRef(values),
      estimatedTotal: quote.total,
      planLabel: plan.label,
    });
    toast.success("Session request ready. Email SSPIRE to confirm availability.");
  };

  if (confirmedBooking) {
    const room =
      GAMING_ROOMS.find((item) => item.slug === confirmedBooking.zoneSlug) ??
      initialRoom;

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
            is ready. Email the SSPIRE team to confirm availability. This is a
            price estimate; no tax has been added.
          </p>

          <div className="mt-7 grid gap-3 rounded-xl border border-border-blue bg-obsidian/80 p-5 text-left text-xs sm:grid-cols-2">
            <div>
              <p className="text-steel-gray">ZONE &amp; SETUP</p>
              <p className="mt-1 font-bold text-white">
                Room {room.id} · {confirmedBooking.planLabel}
              </p>
            </div>
            <div>
              <p className="text-steel-gray">DATE &amp; TIME</p>
              <p className="mt-1 font-bold text-white">
                {confirmedBooking.date} · {confirmedBooking.timeSlot}
              </p>
            </div>
            <div>
              <p className="text-steel-gray">DURATION &amp; RATE</p>
              <p className="mt-1 font-bold text-white">
                {formatDuration(confirmedBooking.durationMinutes)} ·{" "}
                {confirmedBooking.pricingMode === "package"
                  ? "Package"
                  : "Hourly"}
              </p>
            </div>
            <div>
              <p className="text-steel-gray">STATIONS &amp; PLAYERS</p>
              <p className="mt-1 font-bold text-white">
                {confirmedBooking.stationCount} station
                {confirmedBooking.stationCount === 1 ? "" : "s"} ·{" "}
                {confirmedBooking.players} player
                {confirmedBooking.players === 1 ? "" : "s"}
              </p>
            </div>
            <div>
              <p className="text-steel-gray">ESTIMATED TOTAL · NO TAX</p>
              <p className="mt-1 font-heading text-lg font-bold text-electric-cyan">
                {formatTaka(confirmedBooking.estimatedTotal)}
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

  const selectedPlans = getPricingPlansForRoom(selectedRoom.id);

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-8 rounded-2xl border border-border-blue bg-deep-space/75 p-6 sm:p-8 lg:col-span-2"
        >
          <div>
            <h2 className="font-heading text-xl font-bold text-white">
              1. Choose Your Gaming Zone
            </h2>
            <p className="mt-1 text-xs text-steel-gray">
              Pick a room, setup type, and number of stations to see your live price comparison.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {GAMING_ROOMS.map((room) => {
                const active = selectedZoneSlug === room.slug;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => selectRoom(room.slug)}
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
              <p className="mt-2 text-xs text-alert">{errors.zoneSlug.message}</p>
            )}
          </div>

          {selectedPlans.length > 1 && (
            <div className="border-t border-border-blue/70 pt-7">
              <h2 className="font-heading text-xl font-bold text-white">
                Choose Your Console
              </h2>
              <p className="mt-1 text-xs text-steel-gray">
                Room 03 rates differ by console type.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {selectedPlans.map((plan) => {
                  const active = selectedStationType === plan.stationType;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => selectStationType(plan.stationType)}
                      className={`rounded-xl border p-4 text-left transition-all ${
                        active
                          ? "border-electric-cyan bg-electric-cyan/10"
                          : "border-border-blue bg-obsidian/70 hover:border-electric-cyan/40"
                      }`}
                    >
                      <span className="font-heading text-base font-bold text-white">
                        {plan.label}
                      </span>
                      <span className="mt-1 block text-xs text-electric-cyan">
                        {formatTaka(plan.hourlyRate)} per hour · up to {plan.stationCount} stations
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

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
                  htmlFor="booking-station-count"
                  className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
                >
                  NUMBER OF STATIONS (MAX {selectedPlan.stationCount})
                </label>
                <input
                  id="booking-station-count"
                  type="number"
                  min={1}
                  max={selectedPlan.stationCount}
                  step={1}
                  {...register("stationCount", { valueAsNumber: true })}
                  className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white focus:border-electric-cyan focus:outline-none"
                />
                {errors.stationCount && (
                  <p className="mt-1.5 text-xs text-alert">
                    {errors.stationCount.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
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
                step={1}
                {...register("players", { valueAsNumber: true })}
                className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white focus:border-electric-cyan focus:outline-none"
              />
              {errors.players && (
                <p className="mt-1.5 text-xs text-alert">
                  {errors.players.message}
                </p>
              )}
            </div>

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

            <div className="mt-5">
              <span className="mb-2.5 block text-xs font-bold tracking-wider text-steel-gray">
                SESSION LENGTH
              </span>
              <div className="flex flex-wrap gap-2.5">
                {getAvailableDurations(selectedPlan).map((durationMinutes) => {
                  const active = selectedDuration === durationMinutes;
                  const hasPackage = Boolean(
                    getPackageForDuration(selectedPlan, durationMinutes),
                  );
                  return (
                    <button
                      key={durationMinutes}
                      type="button"
                      onClick={() => setSessionDuration(durationMinutes)}
                      className={`rounded-lg border px-4 py-2.5 text-xs font-bold transition-all ${
                        active
                          ? "border-electric-cyan bg-electric-cyan text-obsidian"
                          : "border-border-blue bg-obsidian/70 text-steel-gray hover:border-electric-cyan/50 hover:text-white"
                      }`}
                    >
                      {formatDuration(durationMinutes)}
                      {hasPackage && (
                        <span className="ml-2 rounded-full bg-obsidian/15 px-1.5 py-0.5 text-[9px]">
                          PACKAGE
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-electric-cyan/20 bg-obsidian/50 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    Hourly &amp; package comparison
                  </h3>
                  <p className="mt-1 text-xs text-steel-gray">
                    {selectedPlan.label} · {selectedStationCount} station
                    {selectedStationCount === 1 ? "" : "s"} · {formatDuration(selectedDuration)}
                  </p>
                </div>
                {groupDiscountPercent > 0 && selectedPricingMode === "hourly" && (
                  <span className="rounded-full border border-electric-cyan/25 bg-electric-cyan/10 px-3 py-1 text-[10px] font-bold text-electric-cyan">
                    {groupDiscountPercent}% ROOM 01 GROUP DISCOUNT
                  </span>
                )}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={!canSelectHourly}
                  onClick={() =>
                    setValue("pricingMode", "hourly", { shouldValidate: true })
                  }
                  className={`rounded-xl border p-4 text-left transition-all ${
                    selectedPricingMode === "hourly"
                      ? "border-electric-cyan bg-electric-cyan/10"
                      : "border-border-blue bg-deep-space/55 hover:border-electric-cyan/40"
                  } ${!canSelectHourly ? "cursor-not-allowed opacity-65" : ""}`}
                >
                  <span className="text-[10px] font-bold tracking-[0.16em] text-steel-gray">
                    {canSelectHourly ? "HOURLY RATE" : "HOURLY-RATE REFERENCE"}
                  </span>
                  <span className="mt-2 block font-heading text-2xl font-bold text-white">
                    {formatTaka(hourlyQuote.total)}
                  </span>
                  {groupDiscountPercent > 0 && (
                    <span className="mt-1 block text-[10px] text-electric-cyan">
                      Includes {groupDiscountPercent}% group discount
                    </span>
                  )}
                  {!canSelectHourly && (
                    <span className="mt-1 block text-[10px] leading-4 text-steel-gray">
                      Reference only. A 30-minute session uses the listed package price.
                    </span>
                  )}
                </button>

                {selectedPackage ? (
                  <button
                    type="button"
                    onClick={() =>
                      setValue("pricingMode", "package", { shouldValidate: true })
                    }
                    className={`rounded-xl border p-4 text-left transition-all ${
                      selectedPricingMode === "package"
                        ? "border-electric-cyan bg-electric-cyan/10"
                        : "border-border-blue bg-deep-space/55 hover:border-electric-cyan/40"
                    }`}
                  >
                    <span className="text-[10px] font-bold tracking-[0.16em] text-steel-gray">
                      {selectedPackage.label.toUpperCase()} PACKAGE
                    </span>
                    <span className="mt-2 block font-heading text-2xl font-bold text-white">
                      {formatTaka(packageQuote?.total ?? 0)}
                    </span>
                    {groupDiscountPercent > 0 && (
                      <span className="mt-1 block text-[10px] text-steel-gray">
                        Group discount not combined with package
                      </span>
                    )}
                  </button>
                ) : (
                  <div className="rounded-xl border border-border-blue bg-deep-space/35 p-4">
                    <span className="text-[10px] font-bold tracking-[0.16em] text-steel-gray">
                      PACKAGE
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-steel-gray">
                      No package for this session length
                    </span>
                  </div>
                )}
              </div>

              {groupDiscountPercent > 0 && (
                <p className="mt-3 text-[10px] leading-5 text-steel-gray">
                  Room 01 discounts are available for exactly 5 PCs (5%) or all
                  10 PCs (10%). Other quantities receive no group discount.
                </p>
              )}
            </div>
          </div>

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
              {selectedRoom.category} · {selectedPlan.label}
            </p>

            <div className="mt-6 space-y-3 border-t border-border-blue pt-5 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-steel-gray">
                  <Monitor size={15} className="text-electric-cyan" />
                  Stations
                </span>
                <span className="text-right font-semibold text-white">
                  {selectedStationCount} · {selectedPlan.unitLabel}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-steel-gray">
                  <CalendarCheck size={15} className="text-electric-cyan" />
                  Date
                </span>
                <span className="font-semibold text-white">
                  {selectedDate || "Select a date"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-steel-gray">
                  <Clock3 size={15} className="text-electric-cyan" />
                  Time &amp; length
                </span>
                <span className="text-right font-semibold text-white">
                  {selectedTimeSlot} · {formatDuration(selectedDuration)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-steel-gray">
                  <Users size={15} className="text-electric-cyan" />
                  Players
                </span>
                <span className="font-semibold text-white">
                  {selectedPlayers} {selectedPlayers === 1 ? "player" : "players"}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-electric-cyan/25 bg-obsidian/80 p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-electric-cyan">
                <Gamepad2 size={15} />
                ESTIMATED PRICE · NO TAX
              </div>
              <p className="mt-2 font-heading text-3xl font-bold text-white">
                {formatTaka(selectedQuote.total)}
              </p>
              <p className="mt-1 text-xs text-steel-gray">
                {selectedPricingMode === "package"
                  ? `${selectedPackage?.label ?? "Session"} package`
                  : `${formatTaka(selectedPlan.hourlyRate)} per station per hour`}
              </p>
              {selectedPricingMode === "hourly" && groupDiscountPercent > 0 && (
                <p className="mt-2 text-xs font-semibold text-electric-cyan">
                  {groupDiscountPercent}% Room 01 group discount applied
                </p>
              )}
              {selectedPricingMode === "package" && groupDiscountPercent > 0 && (
                <p className="mt-2 text-[10px] text-steel-gray">
                  Package and group discounts are not combined.
                </p>
              )}
              <p className="mt-3 border-t border-border-blue/70 pt-3 text-[10px] leading-5 text-steel-gray">
                Estimated total for {selectedStationCount} station
                {selectedStationCount === 1 ? "" : "s"}. No tax has been added.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-2 text-xs text-steel-gray">
              <Gamepad2 size={15} className="mt-0.5 shrink-0 text-electric-cyan" />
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
