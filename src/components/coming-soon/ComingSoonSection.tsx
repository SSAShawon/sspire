"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowRight, BellRing, CheckCircle2, Sparkles } from "lucide-react";

interface ComingSoonSectionProps {
  title: string;
  accentWord: string;
  subtitle: string;
  highlights: { title: string; detail: string }[];
}

export default function ComingSoonSection({
  title,
  accentWord,
  subtitle,
  highlights,
}: ComingSoonSectionProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
    toast.success("You're on the early-access list!");
    setEmail("");
  };

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Highlights */}
        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-blue bg-deep-space/75 p-6 transition-colors hover:border-neon-violet/50"
            >
              <span className="font-heading text-xs font-bold tracking-[0.22em] text-neon-violet">
                0{index + 1} · UPCOMING
              </span>
              <h2 className="mt-3 font-heading text-xl font-bold text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-steel-gray">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Waitlist Card */}
        <div className="relative overflow-hidden rounded-2xl border border-neon-violet/30 bg-deep-space/90 p-8 sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-neon-violet/15 blur-[100px]" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-neon-violet/30 bg-neon-violet/10 px-3 py-1 text-[10px] font-bold tracking-wider text-neon-violet">
                <Sparkles size={12} />
                LAUNCHING SOON
              </div>

              <h2 className="font-heading text-3xl font-bold text-white">
                {title}{" "}
                <span className="text-electric-cyan">{accentWord}</span>
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-gray">
                {subtitle}
              </p>
            </div>

            {submitted ? (
              <div className="flex items-center gap-3 rounded-xl border border-electric-cyan/30 bg-electric-cyan/10 px-5 py-4 text-sm font-semibold text-electric-cyan">
                <CheckCircle2 size={20} />
                We&apos;ll notify you at launch!
              </div>
            ) : (
              <form
                onSubmit={handleNotify}
                className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-md"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for launch updates"
                  className="flex-1 rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/60 focus:border-neon-violet focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-electric-cyan px-5 py-3 text-xs font-extrabold tracking-wider text-obsidian transition-colors hover:bg-white"
                >
                  <BellRing size={15} />
                  NOTIFY ME
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Back to Gaming */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border-blue bg-obsidian/70 p-6 sm:flex-row">
          <p className="text-sm text-steel-gray">
            While this vertical prepares for launch, our{" "}
            <span className="font-semibold text-white">
              23 gaming stations
            </span>{" "}
            are ready for exploration.
          </p>
          <Link
            href="/gaming"
            className="inline-flex items-center gap-2 rounded-lg border border-electric-cyan/40 bg-electric-cyan/10 px-5 py-3 text-xs font-bold text-electric-cyan transition-all hover:bg-electric-cyan hover:text-obsidian"
          >
            EXPLORE SSPIRE GAMING
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
