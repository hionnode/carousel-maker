# Carousel Maker

CLI-first LinkedIn carousel generator. Claude Code generates the carousel JSON, the web app renders and exports it.

## Workflow

1. User asks Claude Code: "generate a carousel about [topic]"
2. Claude Code reads `CAROUSEL-PROMPT.md` for the schema/rules, generates JSON, saves to `carousels/{topic-slug}.json`
3. Web app (`pnpm dev`) auto-loads the latest JSON and renders Excalidraw-style slides
4. User requests changes via CLI: "change slide 3 to a comparison layout" → Claude Code edits the JSON → web auto-refreshes
5. User exports PDF/PNGs from the web UI

## Generating a Carousel

When asked to generate a carousel:
1. Read `CAROUSEL-PROMPT.md` for the full schema, element types, icons, viz types, and rules
2. Generate a complete `CarouselData` JSON object
3. Save to `carousels/{topic-slug}.json`
4. Run `pnpm validate` to render all slides server-side and check for layout issues
5. **Critique step**: Read the rendered PNGs from `previews/slide-*.png` and launch a critique agent to review ALL slides for:
   - Text overlapping other text/elements
   - Content crammed in top half (not using full 1350px height)
   - Elements outside safe zone (x: 60-1020, y: 80-1250)
   - Title text too long for title bar
   - Empty/broken slides (rendering failed)
   - Poor visual balance or spacing
   - Arrow/line endpoints misaligned with boxes/icons
6. Fix any issues found by the critique agent
7. Re-run `pnpm validate` to confirm fixes
8. The web app polls `carousels/` every 2 seconds and auto-loads changes

## Tech Stack

- **Framework:** Astro 6 with React islands + @astrojs/node adapter
- **Rendering:** rough.js for hand-drawn/sketchy diagram aesthetic on HTML canvas
- **Styling:** Tailwind CSS v4 via @tailwindcss/vite
- **Export:** jsPDF for PDF, jszip for PNG zip (via canvas.toDataURL)
- **Font:** Caveat (Google Fonts, hand-drawn variable font)
- **Package Manager:** pnpm
- **No API key needed** — generation happens via Claude Code in-conversation

## Architecture

```
CAROUSEL-PROMPT.md               — Generation prompt (schema, rules, examples)
carousels/                       — Generated carousel JSON files
  {topic-slug}.json              — One file per carousel

src/
  pages/
    index.astro                  — Main page (loads CarouselViewer island)
    api/carousels/index.ts       — GET: list available carousel files
    api/carousels/[slug].ts      — GET: load specific carousel JSON
  layouts/Layout.astro           — HTML shell, dark theme
  styles/global.css              — Tailwind + @font-face for Caveat
  components/
    CarouselViewer.tsx           — Main React island (client:load)
    SlideCanvas.tsx              — Renders one Slide to canvas via rough.js
    SlidePreview.tsx             — Carousel navigation, thumbnails, keyboard nav
    PostPreview.tsx              — LinkedIn post text with copy + char count
    ExportControls.tsx           — PDF/PNG export buttons
lib/
  types.ts                       — All TypeScript types
  design-system.ts               — Colors, fonts, spacing, rough.js defaults
  claude.ts                      — validateAndNormalize utility
  fonts.ts                       — FontFace loading utility
  renderer.ts                    — Master renderSlide() dispatcher
  layout-engine.ts               — Grid, wrap, clamp utilities
  export.ts                      — canvas → PDF / PNG zip
  icons.ts                       — 38 hand-drawn icon SVG paths
  icon-renderer.ts               — Icon scale/transform/render
  render/primitives.ts           — Element rendering functions
```

## Design System

- **Slide:** 1080 x 1350px portrait (4:5), 8px grid
- **Safe zone:** 60px left/right, 80px top, 100px bottom
- **Palette:** Dark navy (#1a1a2e) bg, 7 accents (teal, orange, purple, green, pink, yellow, blue)
- **Font:** Caveat at 96/64/48/40/32/28/24px
- **rough.js:** roughness=0.8, bowing=1, seed=42
- **Fills:** solid (primary), hachure (secondary), cross-hatch, dots, none
- **Icons:** 38 DevOps/Cloud/AI icons as simplified SVG paths

## 13 Visualization Types

title, flow, architecture, sequence, comparison, hierarchy, timeline, list, metrics, conceptMap, layers, matrix, cta

## Commands

```bash
pnpm dev          # Start Astro dev server (lightweight viewer)
pnpm build        # Production build
pnpm preview      # Preview production build
pnpm validate     # Render all slides to previews/, run layout checks
```
