const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/company/infinex" },
  { label: "X", href: "https://x.com/infinex" },
  { label: "Instagram", href: "https://instagram.com/infinex" },
];

const SYSTEM_LINKS = [
  { label: "The Operating Engine", href: "#engine" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Strategic Briefing", href: "#briefing" },
];

const DIVISION_LINKS = [
  { label: "Infinex Technology", href: "#ecosystem" },
  { label: "Infinex Labs", href: "#ecosystem" },
  { label: "Infinex Systems", href: "#ecosystem" },
  { label: "Infinex Studios", href: "#ecosystem" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-void">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold text-paper">
              <span className="text-blueprint">∞</span>
              INFINEX
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Engineer. Automate. Dominate. Intelligent systems for companies
              built to lead.
            </p>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint">
              System
            </p>
            <ul className="flex flex-col gap-3">
              {SYSTEM_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-muted transition-colors hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint">
              Divisions
            </p>
            <ul className="flex flex-col gap-3">
              {DIVISION_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-muted transition-colors hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint">
              Contact
            </p>
            <a
              href="mailto:hello@infinex.tech"
              className="text-sm text-paper underline decoration-line underline-offset-4 transition-colors hover:decoration-blueprint"
            >
              hello@infinex.tech
            </a>
            <div className="mt-6 flex gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.1em] text-muted transition-colors hover:text-blueprint"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-muted/70">
            © {new Date().getFullYear()} Infinex Technology. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/50">
            System Status: Operational
          </p>
        </div>
      </div>
    </footer>
  );
}
