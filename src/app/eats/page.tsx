import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import EatsMenu from "@/components/services/EatsMenu";

export const metadata: Metadata = {
  title: "SSPIRE Eats – Fuel Your Game",
  description:
    "Browse the SSPIRE Eats gaming café food and drinks menu with prices in Bangladeshi Taka.",
};

export default function EatsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="A COMPACT GAMING CAFÉ MENU"
        titlePrefix="SSPIRE Eats"
        titleAccent="– Fuel Your Game."
        description="Grab a quick bite or a drink between rounds. Browse the menu by category and see prices upfront."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Eats" }]}
        badge="MENU & PRICES"
        badgeTone="cyan"
      />

      <EatsMenu />
    </PageShell>
  );
}
