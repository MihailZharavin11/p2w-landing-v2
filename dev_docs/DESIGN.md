# Design

Dark, deep-green house style carried over from the P2W pitch decks. Emerald is the brand voice,
gold is reserved exclusively for proof numbers and money facts, coral marks pain points. One
deliberate mono voice (`data-label`) inherited from the decks' tracked-caps labels — used for
data-ish kickers and metric captions only, never as generic section scaffolding.

## Color (OKLCH, defined in `app/globals.css`)

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `oklch(16.5% 0.021 170)` | body background |
| `--bg-deep` | `oklch(13% 0.016 172)` | alternating sections, footer, phone frames |
| `--surface` / `--surface-2` | `oklch(20.5% / 24% 0.026-0.03 168)` | cards, chips |
| `--line` / `--line-soft` | `oklch(38% 0.035 168 / .35 / .18)` | borders, dividers |
| `--ink` / `--ink-soft` / `--ink-mute` | `oklch(96.5% / 82% / 69%)` | headings / body / secondary |
| `--brand` | `oklch(80% 0.175 162)` | emerald accent: highlighted phrases, CTAs, pulses |
| `--gold` | `oklch(84% 0.132 84)` | proof numbers, money facts only |
| `--coral` | `oklch(73% 0.15 27)` | pain points, "without it" labels |

## Typography

- Display: **Bricolage Grotesque** (`--font-display`) — headings, big numbers.
- Body: **Hanken Grotesk** (`--font-body`).
- Data: **Spline Sans Mono** (`--font-mono`) — `.data-label`, wire labels, decision traces.
- Two-tone headline pattern from the decks: white phrase + emerald phrase (`<span class="accent">`).
- Fluid scale via `clamp()`: `--text-hero` up to 4.6rem, `--text-2xl` for section headings.

## Layout & rhythm

- `.container` = min(100% − 2.5rem, 72rem); `.section` padding-block `--space-section`
  (clamp 5.5–10rem). Alternating `--bg-deep` bands separate narrative chapters.
- Radii: 14px (`--radius`) cards, 22px (`--radius-lg`) feature tiles, 999px pills.
- Engines section uses an asymmetric mosaic (span 3/3/3/3/6), not a uniform card grid.

## Motion

- Scroll reveals via `components/Reveal.tsx` (IntersectionObserver toggles `data-shown`;
  fade+22px rise, `--ease-out` = expo-like cubic-bezier, staggered with `delay` prop).
- Diagram life: dots traveling along dashed wires (`travel`/`travelY` keyframes), chips glowing
  in sequence (`chipGlow`), all loops 2–4s.
- Everything collapses to static/visible under `prefers-reduced-motion: reduce` (global kill
  in `globals.css` + reveals default to visible).
- Reveals are progressive enhancement: content is visible by default; the hidden state is opted
  into by JS (`data-reveal="pending"`) in the same tick the IntersectionObserver attaches, so a
  blocked or failed script never leaves blank sections.
- Image containers carry a surface-gradient skeleton tint so lazy screenshots never load as
  black voids on slow connections.

## Components

- `components/SiteHeader` — sticky, blur on an inner layer (`.blur`) so the fixed mobile menu
  isn't trapped in a containing block. Mobile menu: full-screen panel, staggered links.
- `components/module/ModuleShared` — `ModuleHero`, `PhoneShot` (framed phone screenshot),
  `Mechanic` (alternating copy/visual rows with Without/With compare), `StatsBand`, `ModuleCta`.
- Product imagery lives in `public/product/` — real screenshots extracted from the pitch decks
  (`pdfimages` from `presentation/*.pdf`; re-extract via assets/ renders if decks change).
- `components/MissionsPhone` — live HTML/CSS rebuild of the missions widget screen (replaces the
  placeholder-copy raster); used in the landing hero, engines mosaic and /gamification.
- `components/module/ChurnMini` — legible CSS distillation of the churn dashboard for the
  /analytics hero (raster dashboards remain as the gallery below).
- `components/DemoCta` — the one Book-a-demo link: same URL, title + sr-only new-tab cue; big
  CTAs use a diagonal ↗ arrow to signal the external Calendly hop.

## Voice

Confident expert: short sentences, real numbers, no shouting. Copy leads with the player-behavior
story, proof numbers close. Every page ends at Book a Demo (calendly.com/plug-2-win/demo).
