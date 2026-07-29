import { Pillar } from "@/lib/types";
import SchematicFrame from "./ui/SchematicFrame";

const PILLARS: Pillar[] = [
  {
    index: "01",
    name: "Architecture",
    description: "Web platforms and high-scalability application engineering.",
  },
  {
    index: "02",
    name: "Automation",
    description:
      "Enterprise AI pipelines, workflow integrations, and task elimination.",
  },
  {
    index: "03",
    name: "Acquisition",
    description: "Autonomous lead conversion funnels and revenue systems.",
  },
  {
    index: "04",
    name: "Positioning",
    description: "Executive branding and market dominance frameworks.",
  },
  {
    index: "05",
    name: "Media",
    description: "Documentary-grade visual production and narrative engines.",
  },
  {
    index: "06",
    name: "Protection",
    description: "Structural legal architecture and scalable asset security.",
  },
];

export default function OperatingEngine() {
  return (
    <section id="engine" className="relative border-b border-line bg-void py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-blueprint">
            <span className="h-px w-8 bg-blueprint" />
            System Architecture
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-paper sm:text-5xl">
            The Operating Engine
          </h2>
          <p className="mt-5 text-balance font-body text-muted sm:text-lg">
            Six interlocking disciplines, run as one system. Each pillar
            compounds the others — engineered together, not sold separately.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <SchematicFrame key={pillar.index} className="h-full">
              <div className="flex h-full flex-col justify-between bg-panel p-7 transition-colors duration-300 hover:bg-panel-raised">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-blueprint">
                    {pillar.index}
                  </span>
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-line-bright transition-colors duration-300 group-hover:bg-blueprint"
                  />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold text-paper">
                    {pillar.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </SchematicFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
