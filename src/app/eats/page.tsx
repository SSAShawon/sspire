import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import ServiceOverviewSection from "@/components/services/ServiceOverviewSection";

export const metadata: Metadata = {
  title: "SSPIRE Eats",
  description:
    "Explore snacks, specialty drinks, and gamer-friendly food at SSPIRE Eats in Khulna.",
};

const eatsHighlights = [
  {
    title: "Match-ready bites",
    detail:
      "Grab easy-to-enjoy snacks and shareable food between rounds without missing the fun.",
  },
  {
    title: "Coffee & cold drinks",
    detail:
      "Recharge with a coffee, cold brew, or refreshing drink during your gaming session.",
  },
  {
    title: "Squad combos",
    detail:
      "Bring the crew together with shareable options for tournament nights and long sessions.",
  },
];

export default function EatsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="FUEL YOUR NEXT SESSION"
        titlePrefix="SSPIRE"
        titleAccent="EATS."
        description="Good games deserve good fuel. Find snacks, coffee, and refreshing drinks to keep your session going."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Eats" }]}
        badge="NOW OPEN"
        badgeTone="cyan"
      />

      <ServiceOverviewSection
        introTitle="Play on."
        introAccent="We have the snacks."
        introText="Take a quick break or make it a full squad spread. Ask the SSPIRE Eats team about today's menu and in-café options."
        actionLabel="ASK ABOUT TODAY'S MENU"
        actionHref="/contact"
        secondaryLabel="BOOK A SESSION"
        secondaryHref="/booking"
        highlights={eatsHighlights}
      />
    </PageShell>
  );
}
