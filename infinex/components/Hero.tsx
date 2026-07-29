"use client";

import BlueprintGrid from "./ui/BlueprintGrid";

export default function Hero({
  onOpenBriefing,
}: {
  onOpenBriefing: () => void;
}) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-line bg-void pt-16"
    >
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <BlueprintGrid />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-fade"
        aria-hidden
      />

      {/* HUD corner coordinates */}
      <div className="pointer-events-none absolute left-5 top-20 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70 sm:block">
        REF. INFX—01 / SYSTEM ONLINE
      </div>
      <div className="pointer-events-none absolute bottom-8 right-5 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70 sm:block">
        26.1445°N / 91.7362°E
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-blueprint">
            <span className="h-px w-8 bg-blueprint" />
            Strategic Systems Group
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-paper sm:text-6xl lg:text-7xl">
            Engineer.
            <br />
            Automate.
            <br />
            <span className="text-blueprint">Dominate.</span>
          </h1>

          <p className="mt-8 max-w-xl text-balance font-body text-base leading-relaxed text-muted sm:text-lg">
            We architect intelligent digital systems, automate core business
            operations, and build acquisition engines that position ambitious
            companies to lead their markets.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              onClick={onOpenBriefing}
              className="group relative overflow-hidden border border-amber bg-amber px-7 py-4 font-mono text-sm font-medium uppercase tracking-[0.1em] text-void transition-colors hover:bg-transparent hover:text-amber"
            >
              Secure Strategic Briefing
            </button>
            <a
              href="#engine"
              className="font-mono text-sm uppercase tracking-[0.15em] text-muted underline decoration-line underline-offset-8 transition-colors hover:text-paper hover:decoration-blueprint"
            >
              View the operating engine
            </a>
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Scroll
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-blueprint to-transparent" />
      </div>
    </section>
  );
}
