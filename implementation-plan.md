# Implementation Plan

## Phase 1: Project Scaffolding ✅

- [x] Initialize Next.js 15 project with TypeScript, Tailwind v4, App Router
- [x] Install dependencies: `@anthropic-ai/sdk`, `roughjs`, `jspdf`, `jszip`
- [x] Download Caveat woff2 font to `public/fonts/`
- [x] Set up `.env.local` with `ANTHROPIC_API_KEY`
- [x] Create directory structure (`components/`, `lib/`, `lib/render/`)

## Phase 2: Design System + Types ✅

- [x] Define `lib/types.ts` — DiagramElement union (10 types), Slide, CarouselData, IconName (38 icons), VisualizationType (13 types)
- [x] Define `lib/design-system.ts` — colors, typography, spacing, rough.js defaults, slide dimensions
- [x] Define `lib/fonts.ts` — FontFace loading utility for Caveat

## Phase 3: Icon System ✅

- [x] Build `lib/icons.ts` — 25+ hand-drawn icon definitions (SVG paths in 100x100 viewBox)
  - DevOps: kubernetes, docker, helm, nginx
  - AWS: lambda, s3, ec2, ecs, cloudfront, api-gateway, dynamodb, rds, sqs, sns, iam, vpc
  - CI/CD: github-actions, argocd, terraform
  - Monitoring: prometheus, grafana
  - Databases: redis, postgresql, mongodb, kafka
  - AI/ML: neural-network, llm, agent
  - Generic: cloud, server, database, container, lock, check, user, globe, gear, lightning
- [x] Build `lib/icon-renderer.ts` — SVG path transform + rough.js rendering

## Phase 4: Renderer ✅

- [x] Build `lib/render/primitives.ts` — renderBox, renderCircle, renderText, renderArrow, renderLine, renderGroup, renderBulletList, renderMetric, renderDivider, renderElement dispatcher
- [x] Build `lib/renderer.ts` — master renderSlide() with background, slide number, progress dots, title bar
- [x] Build `lib/layout-engine.ts` — gridSnap, clampToSafeZone, wrapText, distribute utilities

## Phase 5: Claude Integration ✅

- [x] Build `lib/claude.ts` — 8-section system prompt, JSON schema for structured output, validation/normalization
- [x] Build `app/api/generate/route.ts` — POST endpoint accepting GenerateRequest

## Phase 6: UI + Export ✅

- [x] Build `app/page.tsx` — main page with topic input, slide count, style selector, generate button
- [x] Build `components/SlideCanvas.tsx` — single slide canvas rendering
- [x] Build `components/SlidePreview.tsx` — carousel navigation, thumbnails, keyboard arrows
- [x] Build `components/PostPreview.tsx` — LinkedIn post text with copy + char count
- [x] Build `components/ExportControls.tsx` — PDF + PNG zip export
- [x] Build `lib/export.ts` — jsPDF and jszip export pipeline

## Phase 7: Polish + Iteration

- [ ] Test with real topics and iterate on Claude system prompt
- [ ] Add regenerate individual slide capability
- [ ] Loading skeleton states
- [ ] Error handling refinements
- [ ] Mobile-responsive layout improvements
- [ ] Topic suggestions / recent generations

## Technical Notes

**Why rough.js over full Excalidraw:**
Excalidraw's scene JSON is complex and tightly coupled to its editor. rough.js gives us the same hand-drawn aesthetic (it's what Excalidraw uses internally) with full control over layout.

**Why canvas over SVG:**
Canvas gives pixel-perfect export at exact dimensions via `canvas.toDataURL()`. No html-to-image needed.

**Claude prompt strategy:**
8-section system prompt with coordinate system, element types, icon names, viz types, slide structure rules, LinkedIn post rules, and a few-shot example. Cached with `cache_control: ephemeral`.

**LinkedIn carousel specs:**
- Upload format: PDF (multi-page)
- Dimensions: 1080x1350px (4:5 portrait)
- Sweet spot: 7-10 slides
- First slide is the thumbnail — must be a strong hook
