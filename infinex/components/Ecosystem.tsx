import { Division } from "@/lib/types";
import SchematicFrame from "./ui/SchematicFrame";

const DIVISIONS: Division[] = [
  {
    code: "DIV.01",
    name: "Infinex Technology",
    role: "Parent / Strategic Consultation",
    description:
      "The command layer. Sets strategy, allocates the other three divisions, and holds the client relationship end to end.",
  },
  {
    code: "DIV.02",
    name: "Infinex Labs",
    role: "Software Engineering / SaaS",
    description:
      "Builds and ships the platforms — custom web applications, internal tools, and productized SaaS.",
  },
  {
    code: "DIV.03",
    name: "Infinex Systems",
    role: "Hardware Devices / Technical Gear",
    description:
      "Engineers the physical layer — hardware devices and technical gear built to spec for field and floor.",
  },
  {
    code: "DIV.04",
    name: "Infinex Studios",
    role: "Media, Content & Brand Documentaries",
    description:
      "Produces the narrative — documentary-grade films, brand content, and executive media.",
  },
];

export default function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="relative border-b border-line bg-panel py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-blueprint">
            <span className="h-px w-8 bg-blueprint" />
            Ecosystem Overview
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-paper sm:text-5xl">
            Four Divisions. One Command.
          </h2>
          <p className="mt-5 text-balance font-body text-muted sm:text-lg">
            Infinex operates as a single strategic unit split across four
            specialized divisions — each accountable to the same standard.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {DIVISIONS.map((division) => (
            <SchematicFrame key={division.code} label={division.code}>
              <div className="flex flex-col gap-3 bg-void p-8 transition-colors duration-300 hover:bg-panel-raised sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-paper">
                    {division.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-amber">
                    {division.role}
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                    {division.description}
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
