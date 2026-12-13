import { PRICING_PLANS, PRICING_SETTINGS } from "@/config/gaming-data";
import type { PricingPackage, PricingPlan } from "@/types";

export type PricingMode = "hourly" | "package";

export interface PriceQuote {
  total: number;
  subtotal: number;
  discountPercent: number;
}

export function formatTaka(amount: number): string {
  return `৳${new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function formatDuration(durationMinutes: number): string {
  if (durationMinutes < 60) {
    return `${durationMinutes} minutes`;
  }

  const hours = durationMinutes / 60;
  return `${hours} ${hours === 1 ? "hour" : "hours"}`;
}

export function getPricingPlan(
  roomId: string,
  stationType?: PricingPlan["stationType"],
): PricingPlan {
  const plan = PRICING_PLANS.find(
    (item) =>
      item.roomId === roomId &&
      (stationType === undefined || item.stationType === stationType),
  );

  if (!plan) {
    throw new Error(`No pricing plan found for room ${roomId}.`);
  }

  return plan;
}

export function getPricingPlansForRoom(roomId: string): PricingPlan[] {
  return PRICING_PLANS.filter((plan) => plan.roomId === roomId);
}

export function getGroupDiscountPercent(
  plan: PricingPlan,
  stationCount: number,
): number {
  return (
    plan.groupDiscounts?.find((tier) => tier.stationCount === stationCount)
      ?.percent ?? 0
  );
}

export function getPackageForDuration(
  plan: PricingPlan,
  durationMinutes: number,
): PricingPackage | undefined {
  return plan.packages.find(
    (sessionPackage) => sessionPackage.durationMinutes === durationMinutes,
  );
}

export function getAvailableDurations(plan: PricingPlan): number[] {
  if (plan.stationType === "PC") {
    return [60, 120, 180, 240, 300];
  }

  if (plan.stationType === "PS5" || plan.stationType === "XBOX") {
    return [60, 120];
  }

  return [30, 60];
}

function roundToWholeTaka(amount: number): number {
  // Positive BDT totals round to the nearest taka; exactly .50 rounds upward.
  return Math.floor(amount + 0.5);
}

export function calculateHourlyQuote(
  plan: PricingPlan,
  durationMinutes: number,
  stationCount: number,
): PriceQuote {
  const subtotal = plan.hourlyRate * (durationMinutes / 60) * stationCount;
  const discountPercent = getGroupDiscountPercent(plan, stationCount);
  const total = roundToWholeTaka(subtotal * (1 - discountPercent / 100));

  return { total, subtotal: roundToWholeTaka(subtotal), discountPercent };
}

export function calculatePackageQuote(
  plan: PricingPlan,
  sessionPackage: PricingPackage,
  stationCount: number,
): PriceQuote {
  const subtotal = sessionPackage.price * stationCount;
  const groupDiscount = getGroupDiscountPercent(plan, stationCount);
  const discountPercent = PRICING_SETTINGS.combinePackageAndGroupDiscounts
    ? groupDiscount
    : 0;
  const total = roundToWholeTaka(subtotal * (1 - discountPercent / 100));

  return { total, subtotal: roundToWholeTaka(subtotal), discountPercent };
}
