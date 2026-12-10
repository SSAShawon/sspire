import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/ui/PageShell";
import PageHeader from "@/components/ui/PageHeader";
import GameLibraryExplorer from "@/components/gaming/GameLibraryExplorer";

export const metadata: Metadata = {
  title: "Game Library",
  description:
    "Discover popular PC, PS5, Xbox, Racing Simulator, and VR games available at SSPIRE.",
};

export default function GamesLibraryPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="GAME COLLECTION"
        titlePrefix="GAME"
        titleAccent="LIBRARY."
        description="Search and filter our curated lineup of competitive esports, AAA adventures, couch multiplayer sports, racing sim, and VR titles."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gaming", href: "/gaming" },
          { label: "Game Library" },
        ]}
        badge="PC · PS5 · XBOX · SIM · VR"
        actions={
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white"
          >
            BOOK A SESSION
            <ArrowRight size={17} />
          </Link>
        }
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-steel-gray sm:px-8 lg:px-12">
            Loading game library...
          </div>
        }
      >
        <GameLibraryExplorer />
      </Suspense>
    </PageShell>
  );
}
