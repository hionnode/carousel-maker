# Carousel Maker

Generate beautiful LinkedIn and Instagram carousels from a single prompt — powered by Claude Code.

Two modes in one app:

- **LinkedIn** — hand-drawn, Excalidraw-style slides for technical content (diagrams, flows, architectures). Rendered with [rough.js](https://roughjs.com/) and the Caveat font.
- **Instagram** — reference-image-themed infographics with real charts. Drop in 1–5 aesthetic reference images, and the carousel inherits their palette, type, and mood.

You ask Claude Code for a carousel, it writes the JSON, the web app renders it, and you export it as PDF or PNGs.

---

## Why this exists

Most carousel tools force you into clunky drag-and-drop editors. This one flips it:

- **Prompt-driven** — describe the topic, get a finished carousel.
- **Code-edited** — tweak slides by talking to Claude Code ("change slide 3 to a comparison").
- **Locally rendered** — no API keys, no SaaS, no upload of your content.
- **Export-ready** — one click for PDF or a PNG zip.

---

## Requirements

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+
- [Claude Code](https://claude.com/claude-code) (the CLI) — this is how carousels are generated

---

## Quick start

```bash
git clone git@github.com:hionnode/carousel-maker.git
cd carousel-maker
pnpm install
pnpm dev
```

Then open the URL Astro prints (usually `http://localhost:4321`).

In a second terminal, start Claude Code in the same folder:

```bash
claude
```

Ask it for a carousel:

> generate a LinkedIn carousel about Kubernetes networking

Claude reads `CAROUSEL-PROMPT.md`, writes JSON into `carousels/`, and your browser auto-refreshes with the rendered slides.

---

## How it works

```
You → Claude Code → JSON file → Web app renders → You export
```

1. Ask Claude Code for a carousel on any topic.
2. Claude generates a `CarouselData` JSON file in `carousels/` (LinkedIn) or `instagram/carousels/` (Instagram).
3. The web app polls those folders every 2 seconds and auto-loads the newest file.
4. Iterate by chatting: "make slide 4 a timeline", "change the title", "swap the colors".
5. Export to PDF or a PNG zip from the top-right of the viewer.

The top-center toggle in the UI switches between LinkedIn and Instagram modes.

---

## LinkedIn mode

Hand-drawn aesthetic, Caveat font, dark navy background, 7 accent colors.

13 slide layouts available: `title`, `flow`, `architecture`, `sequence`, `comparison`, `hierarchy`, `timeline`, `list`, `metrics`, `conceptMap`, `layers`, `matrix`, `cta`.

38 built-in DevOps / Cloud / AI icons (Kubernetes, Docker, AWS, GCP, Lambda, GPU, etc.).

Slide canvas: 1080 × 1350px (4:5 portrait).

The full schema, element types, and rules live in [`CAROUSEL-PROMPT.md`](CAROUSEL-PROMPT.md) — Claude reads this every time.

---

## Instagram mode

Reference-driven theming + real data viz.

1. Drop 1–5 aesthetic reference images into `instagram/references/{topic-slug}/`.
2. Ask Claude for an Instagram carousel on that topic.
3. Claude extracts a theme (palette, typography, mood) from the references and saves it to `instagram/themes/{topic-slug}.json`.
4. Then it generates the carousel JSON to `instagram/carousels/{topic-slug}.json`.

10 slide types: `cover`, `stat-hero`, `quote`, `chart-feature`, `chart-split`, `infographic-grid`, `feature-list`, `process`, `takeaway`, `cta`.

Charts are real [ApexCharts](https://apexcharts.com/) — line, bar, donut, area — themed to match your references.

> **Heads up:** the prompt is strict about never fabricating statistics. If you don't supply data, charts get labeled `illustrative — not real data`.

The full schema is in [`INSTAGRAM-PROMPT.md`](INSTAGRAM-PROMPT.md).

---

## Exporting

In the viewer, top-right corner:

- **PDF** — one PDF, one slide per page, vector-quality.
- **PNG zip** — individual PNGs at full resolution, ready for upload.

---

## Project layout

```
CAROUSEL-PROMPT.md      LinkedIn generation prompt (the brain)
INSTAGRAM-PROMPT.md     Instagram generation prompt
carousels/              Generated LinkedIn carousel JSON
instagram/
  carousels/            Generated Instagram carousel JSON
  themes/               Extracted theme tokens (palette/type/mood)
  references/{slug}/    Your reference images, one folder per carousel
src/                    Astro + React app (viewer, export, API routes)
lib/                    Rendering pipeline, design system, icons
scripts/validate.ts     Server-side renderer for layout QA
```

---

## Commands

```bash
pnpm dev          # Start the local viewer at http://localhost:4321
pnpm build        # Production build
pnpm preview      # Preview the production build
pnpm validate     # Render every slide to previews/ and run layout checks
```

`pnpm validate` is useful after generating a carousel — it catches overlaps, out-of-bounds text, and broken slides before you export.

---

## Tech stack

- [Astro 6](https://astro.build/) with React islands
- [rough.js](https://roughjs.com/) — hand-drawn LinkedIn rendering on HTML canvas
- [ApexCharts](https://apexcharts.com/) — Instagram data viz
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- [jsPDF](https://github.com/parallax/jsPDF) + [jszip](https://stuk.github.io/jszip/) — exports
- [pnpm](https://pnpm.io/) — package manager

No backend, no API keys, no telemetry. Everything runs locally.

---

## License

MIT
