import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import ServiceOverviewSection from "@/components/services/ServiceOverviewSection";

export const metadata: Metadata = {
  title: "SSPIRE Fit",
  description:
    "Explore performance training, mobility, and recovery experiences at SSPIRE Fit in Khulna.",
};

const fitHighlights = [
  {
    title: "Performance Training",
    detail:
      "Strength and conditioning sessions built around focus, energy, and steady progress.",
  },
  {
    title: "Mobility & Recovery",
    detail:
      "Reset with movement and recovery practices designed for active players and long sessions.",
  },
  {
    title: "Player Performance",
    detail:
      "Build better habits for posture, endurance, reflexes, and everyday athletic performance.",
  },
];

export default function FitPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="TRAIN · RECOVER · PLAY"
        titlePrefix="SSPIRE"
        titleAccent="FIT."
        description="Find your balance between high-energy training and the recovery that keeps you performing at your best."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Fit" }]}
        badge="NOW OPEN"
        badgeTone="cyan"
      />

      <ServiceOverviewSection
        introTitle="Train with purpose."
        introAccent="Recover with intention."
        introText="Explore performance-focused training and recovery experiences at SSPIRE Fit. Contact our team for current session availability and membership options."
        actionLabel="ASK ABOUT FIT"
        actionHref="/contact"
        secondaryLabel="EXPLORE SSPIRE"
        secondaryHref="/gaming"
        highlights={fitHighlights}
      />
    </PageShell>
  );
}
