# CLAUDE.md

Agent-facing repository rules for the Vanguard Portfolio 3D build. Read before generating or editing code. These rules consume the design system and build guide; they never override them.

## Project

A single, type-led, full-bleed landing page for **Edgar Bonilla G. — UX/UI Designer · Accessible Health · Wellness · Fitness · Endurance**, rebuilt as a 3D-scrollable experience: Lenis-smoothed scroll, GSAP scroll choreography, page-wide transform/opacity parallax, and one lazy Three.js cylinder-field set piece (Expertise). Audience: recruiters scanning in 30–60 seconds.

## Stack (do not change without updating the decisions log)

- Next.js 15 (App Router) + TypeScript. `src/app/page.tsx` is a **server** component; sections are `"use client"`.
- Plain CSS + CSS Modules + Vanguard CSS custom properties. **No Tailwind.**
- Fonts: `next/font/google` only — Syne 700, Inter 400/500.
- Animation: GSAP 3.13+ via `@gsap/react` (ScrollTrigger, SplitText).
- Smooth scroll: Lenis.
- 3D: Three.js, lazy-loaded.
- Hosting: Vercel (production deployment protection OFF; alias matched to the resume URL).

## Single-entry rules (enforce strictly)

- Import GSAP **only** from `src/lib/gsap.ts` — never `gsap` directly in a component.
- Initialize Lenis **only** through `src/lib/lenis.ts`.
- Import Three.js **only** inside `src/components/sections/ExpertiseCylinderScene.ts`, which is reached **only** via dynamic `import()`. Never statically import `three` anywhere else (it must stay off the critical bundle).
- Read all copy, claims, URLs, and capability lists from `src/lib/content.ts`. Components never hardcode claims.

## Token contract

- Components consume **semantic** tokens only (`--surface-bg-default`, `--text-brand`, `--space-inset-xl`). Primitives live in `src/styles/tokens.css`.
- Any raw value in component CSS requires a same-line `/* QA exception: reason */`. The Expertise scrim vignette is the one pre-approved exception.
- Approved contrast pairs only: `#FF4F18`/`#050505`, `#A3A3A3`/`#050505`, `#000000`/`#FF4F18`. Project teals only inside glass cards.

## Layout & order

- Fixed section order: `Loader → Intro → Hero → About → Expertise → Mvp → Projects → Contact`.
- The hero owns the **only** `h1` and is **type-led, WebGL-free**. Never add hero photography or a second `h1`.
- Expertise uses `<h2 id="expertise-title">`; WebGL canvas and scrim are `aria-hidden`. Heading order must stay valid with or without WebGL.

## Scroll, parallax, motion

- Lenis owns scroll interpolation; native `scroll-behavior: smooth` is disabled while `html.lenis` is set.
- Init order: `initLenis()` → register parallax/tint → `requestAnimationFrame(() => ScrollTrigger.refresh())`.
- Animate **transform and opacity only**. No layout-affecting properties, no `background-attachment: fixed`.
- Timing maps to motion tokens: hover 0.1s, transition 0.3s, layout 0.6s, hero 1s. Easings: `EASE_EXPRESSIVE = expo.out` (`cubic-bezier(0.16,1,0.3,1)`), `EASE_EMPHASIZED = power4.inOut` (`cubic-bezier(0.2,0,0,1)`).
- Every animation begins with the `prefersReducedMotion()` guard.

## Three.js scene rules (`ExpertiseCylinderScene.ts`)

- Renderer: ACES Filmic tone mapping, exposure 1.25, DPR capped 1.5 desktop / 1.2 mobile, `alpha:true`.
- One `InstancedMesh` of high-segment cylinders (64 radial). Never many separate meshes; never `MeshBasicMaterial`; never mostly-emissive; keep roughness ≤ 0.30.
- Camera: perspective FOV 24–32, off-center, cropped. Do not widen FOV or center the camera; do not fix the crop by scaling cylinders.
- Scroll drives `setProgress(p)`, lerping field position/rotation, camera position/lookAt, hot-light position. **Never spin the field.** Text stays stable.
- Render-on-demand (call `render()` after init/resize/progress/static-setup). No permanent RAF loop unless adding the documented ultra-subtle idle drift.
- Lazy boot via IntersectionObserver (`rootMargin: 600px`) + dynamic import; always `dispose()` geometry, material, renderer, and the canvas on unmount.
- No post-processing/bloom, environment maps, or external textures in v1.

## Reduced motion (mandatory)

When `prefers-reduced-motion: reduce`: do not init Lenis, do not create scrub/parallax/crossfade, render the static Expertise frame at `setProgress(0.55)`, keep all text visible, and avoid sticky dependencies that cause mobile jank. The About portrait shows the orange frame statically after 50% scroll instead of crossfading.

## Performance budgets

- Critical route JS ≤ **170KB** gz (React + GSAP + Lenis + sections). **Three.js must not be in it.**
- Deferred WebGL chunk ≤ **180KB** gz, fetched only as Expertise nears the viewport.
- LCP < **2.5s** on mid-range mobile (guaranteed by the type-only hero).

## Links & claims (must hold every deploy)

- Gallery/contact links resolve 200 publicly: Osteóplus `case-study-osteoplus.vercel.app` + `osteoplus-v2-9.vercel.app/es`; Atlan `https://case-study-atlan.vercel.app/` + `https://atlan-performance.vercel.app/`; LinkedIn `linkedin.com/in/edgarbonillag`; resume PDFs `/assets/edgar-bonilla-resume.pdf` and `-es.pdf`.
- The old `git-main` Atlan preview URL appears **nowhere**.
- Endurance Coach row carries **zero** feature claims (WIP); "Notify me" mailto → `erbonilla@outlook.com`.
- Resume parity: `portfolio-uiux-smoky.vercel.app` must serve this build or 308-redirect to it.

## Commands

- `pnpm dev` (Turbopack) · `pnpm build` · `pnpm start` · `pnpm lint` · `pnpm format`.
- `pnpm build` must pass before any deploy. Run the extended day-one 3D gate (setup §13) and build-guide checks 1–16 before calling the site recruiter-ready.

## Do not

- Do not statically import `three`, add a second WebGL scene, or move WebGL onto the critical path.
- Do not add Tailwind, a CMS, Lenis-plus-native-smooth-scroll together, a second `h1`, hero photography, or production deployment protection.
- Do not hardcode copy/claims/URLs outside `content.ts`.
- Do not animate non-transform/opacity properties or ship motion without a reduced-motion fallback.
- Do not invent claims, URLs, or assets; everything traces to the build guide and design system.
