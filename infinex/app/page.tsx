"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OperatingEngine from "@/components/OperatingEngine";
import Ecosystem from "@/components/Ecosystem";
import Footer from "@/components/Footer";
import BriefingForm from "@/components/BriefingForm";
import SchematicFrame from "@/components/ui/SchematicFrame";

export default function Home() {
  const [briefingOpen, setBriefingOpen] = useState(false);

  return (
    <>
      <Navbar onOpenBriefing={() => setBriefingOpen(true)} />

      <main>
        <Hero onOpenBriefing={() => setBriefingOpen(true)} />
        <OperatingEngine />
        <Ecosystem />

        <section
          id="briefing"
          className="relative border-b border-line bg-panel py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SchematicFrame label="INTAKE.04">
              <div className="flex flex-col items-start gap-8 bg-void p-8 sm:p-14 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-blueprint">
                    <span className="h-px w-8 bg-blueprint" />
                    Strategic Briefing
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl">
                    Four questions. One decision point.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    Tell us the objective, the bottleneck, and the scale.
                    We&apos;ll come back with how Infinex would build it —
                    reviewed by a strategist, not a bot.
                  </p>
                </div>
                <button
                  onClick={() => setBriefingOpen(true)}
                  className="shrink-0 border border-amber bg-amber px-8 py-4 font-mono text-sm font-medium uppercase tracking-[0.1em] text-void transition-colors hover:bg-transparent hover:text-amber"
                >
                  Secure Strategic Briefing
                </button>
              </div>
            </SchematicFrame>
          </div>
        </section>
      </main>

      <Footer />

      <BriefingForm
        isOpen={briefingOpen}
        onClose={() => setBriefingOpen(false)}
      />
    </>
  );
}
