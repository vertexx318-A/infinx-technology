# Infinex — Marketing Site

Next.js 14 (App Router) + TypeScript + Tailwind CSS. Dark, blueprint/instrumentation
aesthetic — schematic corner-bracket framing, a live canvas node-graph in the hero,
and a monospace "systems console" register throughout.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** with a custom token system (see `tailwind.config.ts`)
- Fonts via `next/font/google`: Space Grotesk (display), IBM Plex Sans (body),
  IBM Plex Mono (data / labels)
- No external UI or animation libraries — the hero background is a hand-rolled
  `<canvas>` animation (`components/ui/BlueprintGrid.tsx`) that respects
  `prefers-reduced-motion`.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Project structure

```
app/
  layout.tsx        Root layout, font loading, metadata
  globals.css        Tailwind directives + base technical styling
  page.tsx           Assembles all sections, owns the briefing-modal state
components/
  Navbar.tsx          Brand mark, nav links, CTA, mobile menu
  Hero.tsx            Headline, subhead, CTA, canvas background
  OperatingEngine.tsx The six-pillar system grid
  Ecosystem.tsx        Four sub-division cards
  BriefingForm.tsx     4-step intake modal, fully client-state driven
  Footer.tsx           Nav, socials, contact, copyright
  ui/
    SchematicFrame.tsx  Signature corner-bracket frame used across cards
    BlueprintGrid.tsx   Animated canvas node-graph
lib/
  types.ts            Shared types for the pillars, divisions, and form data
```

## The intake form

`components/BriefingForm.tsx` holds all form state locally (`useState`) — no
external form library. Each step is gated by an `isStepValid` check before
"Continue" is enabled. On submit it currently just flips to a confirmation
state; wire `handleSubmit` up to an API route (e.g. `app/api/briefing/route.ts`)
or a CRM webhook when you're ready to persist submissions.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) — no environment
   variables are required for the current build.
3. Framework preset: **Next.js** (auto-detected). Default build command
   (`next build`) and output are already correct.

## Notes / next steps

- Copy is placeholder-free and matches the brief exactly; swap the divisions,
  pillar copy, and contact email in the relevant component files as the real
  content evolves.
- Social links in `Footer.tsx` are placeholders — point them at the real
  profiles.
- `BriefingForm` submission is client-only right now (no network call) —
  connect it to your CRM/email provider of choice.
