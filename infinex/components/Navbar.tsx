"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "The Engine", href: "#engine" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Briefing", href: "#briefing" },
];

export default function Navbar({
  onOpenBriefing,
}: {
  onOpenBriefing: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-paper"
        >
          <span className="text-blueprint">∞</span>
          INFINEX
          <span className="hidden font-mono text-[10px] font-normal tracking-[0.3em] text-muted sm:inline">
            /// SYS
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden select-none items-center gap-2 font-mono text-[11px] text-muted lg:flex">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-blueprint" />
            {time || "00:00:00"} UTC
          </span>

          <button
            onClick={onOpenBriefing}
            className="hidden items-center gap-2 border border-amber bg-amber px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-void transition-colors hover:bg-transparent hover:text-amber sm:flex"
          >
            Secure Briefing
          </button>

          <button
            className="flex h-9 w-9 items-center justify-center border border-line text-paper md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="font-mono text-sm">{mobileOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-void px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.15em] text-muted hover:text-paper"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenBriefing();
              }}
              className="mt-2 border border-amber bg-amber px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-void"
            >
              Secure Briefing
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
