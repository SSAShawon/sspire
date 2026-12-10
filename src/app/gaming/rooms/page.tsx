import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import RoomsExplorer from "@/components/gaming/RoomsExplorer";

export const metadata: Metadata = {
  title: "Gaming Rooms",
  description:
    "Browse all 5 SSPIRE gaming rooms and 23 setups across PC Arenas, Console Arena, Racing Simulators, and VR.",
};

export default function GamingRoomsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="EXPLORE OUR GAMING ZONES"
        titlePrefix="GAMING"
        titleAccent="ROOMS."
        description="Five distinct zones crafted for different playstyles — filter by platform and explore specs, stations, and supported games."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gaming", href: "/gaming" },
          { label: "Gaming Rooms" },
        ]}
        badge="5 ZONES · 23 SETUPS"
        actions={
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white"
          >
            BOOK A STATION
            <ArrowRight size={17} />
          </Link>
        }
      />

      <RoomsExplorer />
    </PageShell>
  );
}
