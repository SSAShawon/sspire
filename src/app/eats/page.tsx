import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import ComingSoonSection from "@/components/coming-soon/ComingSoonSection";

export const metadata: Metadata = {
  title: "SSPIRE Eats — Coming Soon",
  description:
    "SSPIRE Eats is launching soon — curated snacks, specialty drinks, and gamer-friendly fuel delivered right to your station.",
};

const eatsHighlights = [
  {
    title: "Station-Side Delivery",
    detail:
      "Order snacks, meals, and cold brews straight from your desk without interrupting a ranked match.",
  },
  {
    title: "Clean Fuel & Coffee",
    detail:
      "Craft iced coffees, energy refreshers, and mess-free bites tailored for keyboard and controller play.",
  },
  {
    title: "Squad Combo Platters",
    detail:
      "Shareable platters built for 5v5 LAN nights, console tournaments, and weekend marathons.",
  },
];

export default function EatsComingSoonPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="SSPIRE LIFESTYLE ECOSYSTEM"
        titlePrefix="SSPIRE"
        titleAccent="EATS."
        description="Fuel your marathon gaming sessions with curated bites, specialty drinks, and desk-side service — coming soon."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Eats" }]}
        badge="COMING SOON"
        badgeTone="violet"
      />

      <ComingSoonSection
        title="Stay Tuned for"
        accentWord="SSPIRE Eats."
        subtitle="Join the update list to preview our menu and opening offers before doors open."
        highlights={eatsHighlights}
      />
    </PageShell>
  );
}
