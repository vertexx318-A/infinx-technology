import { ReactNode } from "react";

type SchematicFrameProps = {
  children: ReactNode;
  label?: string;
  className?: string;
  active?: boolean;
};

/**
 * Signature device: a blueprint/instrumentation corner-bracket frame.
 * Used sparingly around key panels (hero viewport, pillar cards, division
 * cards, the briefing console) to read as calibrated instrumentation
 * rather than a decorative border.
 */
export default function SchematicFrame({
  children,
  label,
  className = "",
  active = false,
}: SchematicFrameProps) {
  const bracketColor = active ? "border-blueprint" : "border-line-bright";

  return (
    <div className={`group relative ${className}`}>
      {/* corner brackets */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -left-px -top-px h-4 w-4 border-l border-t transition-colors duration-300 ${bracketColor} group-hover:border-blueprint`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -right-px -top-px h-4 w-4 border-r border-t transition-colors duration-300 ${bracketColor} group-hover:border-blueprint`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b border-l transition-colors duration-300 ${bracketColor} group-hover:border-blueprint`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b border-r transition-colors duration-300 ${bracketColor} group-hover:border-blueprint`}
      />

      {label && (
        <span
          aria-hidden
          className="absolute -top-3 left-4 bg-void px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
        >
          {label}
        </span>
      )}

      {children}
    </div>
  );
}
