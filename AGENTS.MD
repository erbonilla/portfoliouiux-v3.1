# AGENTS.MD

Agent-facing repository rules for the Vanguard Portfolio 3D build. Read this before generating, editing, auditing, or refactoring code. This file adapts `CLAUDE.md` for Codex-style agents and is governed by the project docs in `docs/`.

## Project

A single, type-led, full-bleed landing page for Edgar Bonilla G. - UX/UI Designer working across accessible health, wellness, fitness, and endurance. The v3d.1 build is a 3D-scrollable recruiter portfolio: Lenis-smoothed scroll, GSAP choreography, transform/opacity parallax, and one lazy Three.js cylinder-field set piece in Expertise.

The audience is recruiters and design leaders scanning in 30-60 seconds. Craft matters, but claim clarity, accessibility, and performance matter more.

## Source Priority

1. `PRODUCT.md` and `docs/04-PRODUCT.md` define users, purpose, brand personality, anti-references, and accessibility principles.
2. `DESIGN.md` and `docs/03-DESIGN.md` define the visual system, tokens, layout, motion, 3D rules, and quality bar.
3. `docs/01-project-detail-and-framework.md` defines the framework, architecture, performance budgets, section specs, and 3D scene details.
4. `docs/02-initial-setup-action-plan.md` defines scaffold steps, project structure, commands, and verification gates.
5. `CLAUDE.md` and this file define agent behavior. They preserve the docs; they do not override them.

## Stack

- Next.js 15 App Router + TypeScript.
- `src/app/page.tsx` is a server component; section components are client components.
- Plain CSS + CSS Modules + Vanguard CSS custom properties. No Tailwind.
- Fonts load through `next/font/google` only: Syne 700 and Inter 400/500.
- Animation uses GSAP 3.13+ through `@gsap/react`.
- Smooth scroll uses Lenis.
- 3D uses Three.js, lazy-loaded only for Expertise.
- Hosting target is Vercel with production deployment protection off.

## Single-Entry Rules

- Import GSAP only from `src/lib/gsap.ts`.
- Initialize Lenis only through `src/lib/lenis.ts`.
- Import Three.js only inside `src/components/sections/ExpertiseCylinderScene.ts`.
- Reach `ExpertiseCylinderScene.ts` only by dynamic `import()`.
- Read all copy, claims, URLs, capability lists, project rows, and contact details from `src/lib/content.ts`.
- Do not hardcode claims or URLs inside components.

## Token Contract

- Components consume semantic tokens only, such as `--surface-bg-default`, `--text-brand`, and `--space-inset-xl`.
- Primitive tokens live in `src/styles/tokens.css`.
- Any raw value in component CSS requires a same-line `/* QA exception: reason */`.
- The Expertise scrim vignette is the one pre-approved exception.
- Approved contrast pairs: `#FF4F18`/`#050505`, `#A3A3A3`/`#050505`, `#000000`/`#FF4F18`.
- Project teals appear only inside glass cards.

## Layout And Content

- Fixed section order: `Loader -> Intro -> Hero -> About -> Expertise -> Mvp -> Projects -> Contact`.
- Hero owns the only `h1`.
- Hero is type-led, WebGL-free, and photography-free.
- Expertise uses `<h2 id="expertise-title">`; its canvas and scrim are `aria-hidden`.
- Heading order must stay valid with or without WebGL.
- Endurance Coach is WIP and carries zero feature claims.

## Motion Rules

- Lenis owns scroll interpolation.
- Disable native smooth scroll while `html.lenis` is active.
- Init order: `initLenis()` -> register parallax/tint -> `requestAnimationFrame(() => ScrollTrigger.refresh())`.
- Animate transform and opacity only unless a documented exception exists.
- No `background-attachment: fixed`.
- Every animation begins with `prefersReducedMotion()`.
- Reduced motion means no Lenis, scrub, parallax, or crossfade; content remains visible.

## Expertise 3D Rules

- Renderer uses ACES Filmic tone mapping, exposure 1.25, `alpha: true`, capped DPR.
- Use one high-segment cylinder `InstancedMesh`; never many separate meshes.
- Never use `MeshBasicMaterial`, mostly-emissive materials, post-processing bloom, environment maps, or external textures in v3d.1.
- Camera stays off-center and cropped. Do not widen FOV, center the camera, or fix crop by scaling cylinders.
- Scroll drives `setProgress(p)` for field position/rotation, camera position/lookAt, and hot-light position.
- Text stays stable. The field never spins.
- Render on demand. Do not add a permanent RAF loop unless implementing the documented ultra-subtle idle drift.
- Always dispose geometry, material, renderer, observers, and canvas on unmount.

## Assets

Use the supplied files in `assets/` as source material. Runtime public copies should be placed under `public/assets/` with stable names from the setup plan.

Known assets:

- `asset-01-osteoplus-wide-duo.png`
- `asset-02-osteoplus-closeup-cta.png`
- `asset-03-atlan-wide-hero.png`
- `asset-05-endurance-coach-teaser-video.mp4`
- `asset-hero-ambient.png`
- `hero-photo.jpg`, `hero-grayscale.png`, `hero-orange.png`
- `(ed)-studio-logo.png`, `(ed)-studio-logo.svg`
- `(ed)-favicon.png`, `(ed)-favicon.svg`
- `edgar-bonilla-resume.pdf`, `edgar-bonilla-resume-es.pdf`

Do not invent assets, URLs, claims, or case-study facts.

## Links And Claims

- Osteoplus case study: `case-study-osteoplus.vercel.app`.
- Osteoplus live product: `osteoplus-v2-9.vercel.app/es`.
- Atlan case study: `https://case-study-atlan.vercel.app/`.
- Atlan live product: `https://atlan-performance.vercel.app/`.
- LinkedIn: `linkedin.com/in/edgarbonillag`.
- Resume PDFs: `/assets/edgar-bonilla-resume.pdf` and `/assets/edgar-bonilla-resume-es.pdf`.
- The old `git-main` Atlan preview URL must appear nowhere.
- Resume parity: `portfolio-uiux-smoky.vercel.app` must serve this build or 308-redirect to it.

## Impeccable Setup

Impeccable is installed locally as a dev dependency and its project-scoped skill files live in `.agents/skills/impeccable/`.

Useful commands:

- `npm run impeccable:help`
- `npm run impeccable:detect -- <target>`
- `npm run impeccable:update`

Run `npm run impeccable:detect -- src` once source files exist, and use Impeccable findings as design QA signals. Its detector is a guardrail, not permission to override this project's intentional Vanguard rules.

## Context7

No callable Context7 skill/tool is available in this session. If Context7 is added later, use it for current framework/library documentation checks, but keep this repository's local docs as the source of truth for product, design, and architecture decisions.

## Commands

Once the Next app exists:

- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm lint`
- `pnpm format`

Current setup tooling:

- `npm run impeccable:help`
- `npm run impeccable:detect -- <target>`
- `npm run impeccable:update`

Before deployment, `pnpm build` must pass, Three.js must remain outside the critical route JS, and the extended 3D gate from `docs/02-initial-setup-action-plan.md` must be satisfied.

## Do Not

- Do not add Tailwind, a CMS, a second `h1`, hero photography, a second WebGL scene, or production deployment protection.
- Do not statically import `three`.
- Do not move WebGL onto the critical path.
- Do not hardcode content outside `src/lib/content.ts`.
- Do not ship motion without reduced-motion fallback.
- Do not animate layout properties.
- Do not rename referenced public asset filenames once they are wired.
- Do not introduce generic SaaS, beige editorial, over-rounded, card-heavy, or AI-template visual patterns.
