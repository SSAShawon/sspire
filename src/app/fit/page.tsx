import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import FitEquipmentShowcase from "@/components/services/FitEquipmentShowcase";

export const metadata: Metadata = {
  title: "SSPIRE Fit – Train Beyond Limits",
  description:
    "Explore the compact SSPIRE Fit equipment showcase. Complimentary access for SSPIRE gaming members.",
};

export default function FitPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="TRAIN · RESET · PLAY"
        titlePrefix="SSPIRE Fit"
        titleAccent="– Train Beyond Limits."
        description="A compact training corner with cardio and strength essentials. Access is free for SSPIRE gaming members."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Fit" }]}
        badge="FREE FOR GAMING MEMBERS"
        badgeTone="violet"
      />

      <FitEquipmentShowcase />
    </PageShell>
  );
}
