import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import ComingSoonSection from "@/components/coming-soon/ComingSoonSection";

export const metadata: Metadata = {
  title: "SSPIRE Fit — Coming Soon",
  description:
    "SSPIRE Fit is launching soon — blending modern fitness, recovery, and performance lifestyle in Khulna.",
};

const fitHighlights = [
  {
    title: "Performance Training",
    detail:
      "Modern strength & conditioning zones built around focus, energy, and everyday athletic progress.",
  },
  {
    title: "Gamer Posture & Recovery",
    detail:
      "Mobility, reflex, and ergonomic recovery programs crafted for long-session esports athletes.",
  },
  {
    title: "Unified SSPIRE Pass",
    detail:
      "Seamless membership integration connecting your fitness and gaming lifestyle under one roof.",
  },
];

export default function FitComingSoonPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="SSPIRE LIFESTYLE ECOSYSTEM"
        titlePrefix="SSPIRE"
        titleAccent="FIT."
        description="Performance training and modern fitness designed for the SSPIRE community — arriving soon in Khulna."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Fit" }]}
        badge="COMING SOON"
        badgeTone="violet"
      />

      <ComingSoonSection
        title="Get Early Access to"
        accentWord="SSPIRE Fit."
        subtitle="Leave your email to receive launch dates, founding member perks, and opening announcements."
        highlights={fitHighlights}
      />
    </PageShell>
  );
}
