"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BriefingFormData,
  CoreObjective,
  ProjectScale,
  Timeline,
  emptyBriefingForm,
} from "@/lib/types";

const OBJECTIVES: CoreObjective[] = [
  "Software Build",
  "Process Automation",
  "Media / Branding",
  "Hardware",
];

const SCALES: ProjectScale[] = ["Pilot", "Growth", "Enterprise", "Not sure yet"];

const TIMELINES: Timeline[] = [
  "ASAP (0–30 days)",
  "1–3 months",
  "3–6 months",
  "Exploratory",
];

const STEP_LABELS = ["Objective", "Bottleneck", "Scale", "Contact"];
const TOTAL_STEPS = STEP_LABELS.length;

export default function BriefingForm({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<BriefingFormData>(emptyBriefingForm);
  const [submitted, setSubmitted] = useState(false);

  // reset when closed
  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setStep(1);
        setData(emptyBriefingForm);
        setSubmitted(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // lock scroll + esc to close
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const isStepValid = useMemo(() => {
    switch (step) {
      case 1:
        return data.objective !== null;
      case 2:
        return data.bottleneck.trim().length >= 10;
      case 3:
        return data.scale !== null && data.timeline !== null;
      case 4:
        return (
          data.name.trim().length > 1 &&
          /\S+@\S+\.\S+/.test(data.email) &&
          data.businessUrl.trim().length > 3
        );
      default:
        return false;
    }
  }, [step, data]);

  if (!isOpen) return null;

  function handleNext() {
    if (step < TOTAL_STEPS) setStep((s) => s + 1);
    else handleSubmit();
  }

  function handleSubmit() {
    // In production this would POST to an API route / CRM.
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void/90 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Strategic briefing intake"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl border border-line bg-panel shadow-2xl">
        {/* corner brackets on the console */}
        <span aria-hidden className="pointer-events-none absolute -left-px -top-px h-5 w-5 border-l border-t border-blueprint" />
        <span aria-hidden className="pointer-events-none absolute -right-px -top-px h-5 w-5 border-r border-t border-blueprint" />
        <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px h-5 w-5 border-b border-l border-blueprint" />
        <span aria-hidden className="pointer-events-none absolute -bottom-px -right-px h-5 w-5 border-b border-r border-blueprint" />

        {/* header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4 sm:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blueprint">
              Strategic Briefing Intake
            </p>
            <p className="mt-1 font-display text-lg font-bold text-paper">
              {submitted ? "Transmission Received" : `Step ${step} of ${TOTAL_STEPS} — ${STEP_LABELS[step - 1]}`}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close briefing form"
            className="flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-blueprint hover:text-paper"
          >
            ✕
          </button>
        </div>

        {/* calibration progress bar */}
        {!submitted && (
          <div className="flex border-b border-line">
            {STEP_LABELS.map((label, i) => {
              const idx = i + 1;
              const state =
                idx < step ? "done" : idx === step ? "active" : "pending";
              return (
                <div key={label} className="flex-1 px-1 pt-3">
                  <div
                    className={`h-1 w-full transition-colors duration-300 ${
                      state === "pending"
                        ? "bg-line"
                        : state === "active"
                        ? "bg-blueprint"
                        : "bg-amber"
                    }`}
                  />
                  <p
                    className={`mt-2 pb-3 font-mono text-[10px] uppercase tracking-[0.15em] ${
                      state === "pending" ? "text-muted/50" : "text-muted"
                    }`}
                  >
                    {String(idx).padStart(2, "0")}. {label}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* body */}
        <div className="max-h-[60vh] overflow-y-auto px-6 py-8 sm:px-8">
          {submitted ? (
            <div className="flex flex-col items-center py-6 text-center">
              <span className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-blueprint">
                Status: Logged
              </span>
              <h3 className="font-display text-2xl font-bold text-paper">
                Your briefing has been logged.
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                A strategist reviews every submission personally. Expect
                contact at {data.email || "the address you provided"} within
                one business day.
              </p>
              <button
                onClick={onClose}
                className="mt-8 border border-line px-6 py-3 font-mono text-xs uppercase tracking-[0.1em] text-paper transition-colors hover:border-blueprint hover:text-blueprint"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              {step === 1 && (
                <fieldset>
                  <legend className="mb-5 text-sm text-muted">
                    What is the core objective of this engagement?
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {OBJECTIVES.map((obj) => (
                      <button
                        key={obj}
                        type="button"
                        onClick={() => setData((d) => ({ ...d, objective: obj }))}
                        aria-pressed={data.objective === obj}
                        className={`border px-5 py-4 text-left font-body text-sm transition-colors ${
                          data.objective === obj
                            ? "border-blueprint bg-blueprint/10 text-paper"
                            : "border-line text-muted hover:border-line-bright hover:text-paper"
                        }`}
                      >
                        {obj}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <div>
                  <label
                    htmlFor="bottleneck"
                    className="mb-3 block text-sm text-muted"
                  >
                    What&apos;s the current bottleneck holding the business back?
                  </label>
                  <textarea
                    id="bottleneck"
                    rows={6}
                    value={data.bottleneck}
                    onChange={(e) =>
                      setData((d) => ({ ...d, bottleneck: e.target.value }))
                    }
                    placeholder="e.g. Manual quoting is eating 15 hours a week and our close rate is falling behind pipeline volume."
                    className="w-full resize-none border border-line bg-void px-4 py-3 font-body text-sm text-paper placeholder:text-muted/50 focus:border-blueprint"
                  />
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted/60">
                    Minimum 10 characters — the more specific, the sharper the
                    briefing.
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-8">
                  <fieldset>
                    <legend className="mb-3 text-sm text-muted">
                      Project scale
                    </legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {SCALES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setData((d) => ({ ...d, scale: s }))}
                          aria-pressed={data.scale === s}
                          className={`border px-3 py-3 text-center font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                            data.scale === s
                              ? "border-blueprint bg-blueprint/10 text-paper"
                              : "border-line text-muted hover:border-line-bright hover:text-paper"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="mb-3 text-sm text-muted">
                      Target timeline
                    </legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {TIMELINES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setData((d) => ({ ...d, timeline: t }))}
                          aria-pressed={data.timeline === t}
                          className={`border px-3 py-3 text-center font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                            data.timeline === t
                              ? "border-blueprint bg-blueprint/10 text-paper"
                              : "border-line text-muted hover:border-line-bright hover:text-paper"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {step === 4 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    id="name"
                    value={data.name}
                    onChange={(v) => setData((d) => ({ ...d, name: v }))}
                    placeholder="Jordan Reyes"
                  />
                  <Field
                    label="Work email"
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(v) => setData((d) => ({ ...d, email: v }))}
                    placeholder="jordan@company.com"
                  />
                  <Field
                    label="Company"
                    id="company"
                    value={data.company}
                    onChange={(v) => setData((d) => ({ ...d, company: v }))}
                    placeholder="Company name"
                  />
                  <Field
                    label="Business URL"
                    id="businessUrl"
                    value={data.businessUrl}
                    onChange={(v) => setData((d) => ({ ...d, businessUrl: v }))}
                    placeholder="yourcompany.com"
                  />
                </div>
              )}
            </>
          )}
        </div>

        {/* footer nav */}
        {!submitted && (
          <div className="flex items-center justify-between border-t border-line px-6 py-5 sm:px-8">
            <button
              type="button"
              onClick={() => (step > 1 ? setStep((s) => s - 1) : onClose())}
              className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-paper"
            >
              {step > 1 ? "← Back" : "Cancel"}
            </button>
            <button
              type="button"
              disabled={!isStepValid}
              onClick={handleNext}
              className="border border-amber bg-amber px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-void transition-colors enabled:hover:bg-transparent enabled:hover:text-amber disabled:cursor-not-allowed disabled:opacity-30"
            >
              {step < TOTAL_STEPS ? "Continue →" : "Submit Briefing"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-muted">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-line bg-void px-4 py-3 font-body text-sm text-paper placeholder:text-muted/50 focus:border-blueprint"
      />
    </div>
  );
}
