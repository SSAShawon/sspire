import { Suspense } from "react";
import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import BookingForm from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book a Session",
  description:
    "Choose a gaming zone and request a station at SSPIRE. Our team can confirm availability and current rates for your session.",
};

export default function BookingPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="RESERVE YOUR STATION"
        titlePrefix="BOOK YOUR"
        titleAccent="SESSION."
        description="Choose your zone and preferred time between 8:00 AM and 12:00 AM. The SSPIRE team will confirm station availability and current rates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book a Session" },
        ]}
        badge="23 STATIONS · 5 ZONES"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-steel-gray sm:px-8 lg:px-12">
            Loading booking builder...
          </div>
        }
      >
        <BookingForm />
      </Suspense>
    </PageShell>
  );
}
