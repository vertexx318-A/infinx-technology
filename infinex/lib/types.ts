export type Pillar = {
  index: string;
  name: string;
  description: string;
};

export type Division = {
  code: string;
  name: string;
  role: string;
  description: string;
};

export type CoreObjective =
  | "Software Build"
  | "Process Automation"
  | "Media / Branding"
  | "Hardware";

export type ProjectScale = "Pilot" | "Growth" | "Enterprise" | "Not sure yet";

export type Timeline = "ASAP (0–30 days)" | "1–3 months" | "3–6 months" | "Exploratory";

export type BriefingFormData = {
  objective: CoreObjective | null;
  bottleneck: string;
  scale: ProjectScale | null;
  timeline: Timeline | null;
  name: string;
  email: string;
  company: string;
  businessUrl: string;
};

export const emptyBriefingForm: BriefingFormData = {
  objective: null,
  bottleneck: "",
  scale: null,
  timeline: null,
  name: "",
  email: "",
  company: "",
  businessUrl: "",
};
