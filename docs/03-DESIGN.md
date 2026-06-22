# Design System

## Overview

Vanguard is a premium, type-led portfolio system for Edgar Bonilla G. The canonical surface is a brand-orange full-bleed canvas with dark-glass panels, uppercase Syne display type, Inter body copy, tight 0–2px geometry, pill controls, and GSAP-powered scroll choreography. The **3D track (v3d.1)** adds Lenis-smoothed scroll, page-wide transform/opacity parallax, and one pinned Three.js cylinder-field set piece (Expertise), without altering the token contract, the type-led hero, or the recruiter scan path.

## Source Of Truth

1. `docs/portfolio-premium-uiux-design-system.md` governs tokens, type styles, contrast pairs, component rules, and developer handoff.
2. `docs/portfolio-recruiter-grade-build-guide.md` governs verified copy, claims, URLs, asset names, and the recruiter checks.
3. `docs/portfolio_expertise_reference_match_instructions.md` governs the Three.js + Lenis scene: renderer, camera, geometry, material, lighting, scroll mapping, lazy-load, reduced-motion, and mobile.
4. `docs/01-project-detail-and-framework.md` and `docs/02-initial-setup-action-plan.md` govern the day-one scaffold, the 3D scroll system, and the extended verification gate.
5. `CLAUDE.md` and `AGENTS.md` preserve agent-facing repository rules.

## Color

- Brand canvas: `#FF4F18`.
- Dark glass surface: `#050505`.
- Dark border: `#262626`.
- Muted text: `#A3A3A3`.
- Text on brand: `#000000`.
- Accent: `#A08C6C`.

Approved contrast pairs: `#FF4F18` on `#050505`; `#A3A3A3` on `#050505`; `#000000` on `#FF4F18`. Project teals (`#14B8A6`, `#0E8A9A`, `#061A26`) appear only inside glass cards. Components consume semantic CSS custom properties only; primitive tokens live in `src/styles/tokens.css`.

## Typography

- Display: Syne 700, uppercase, tight but not cramped.
- Body and UI: Inter 400 and 500.
- Fonts load only through `next/font/google`.
- The hero contains the only `h1`; the Expertise section uses `h2` with a real `id`; heading order is never broken by the WebGL layer.

## Layout

Full-bleed, type-led, dark glass over orange canvas. Page order is fixed: Loader, Intro, Hero, About, **Expertise**, Mvp, Projects, Contact. `src/app/page.tsx` remains a server component; section components are client components. The reference rhythm (Expertise before About) is a documented one-line swap, not the default.

## Scroll System

- **Lenis owns scroll interpolation.** Native `scroll-behavior: smooth` is disabled whenever Lenis is active (`html.lenis`), to prevent stepped or delayed scrub.
- Init order is strict: `initLenis()` → register parallax/tint → `requestAnimationFrame(() => ScrollTrigger.refresh())`.
- Lenis is wired to ScrollTrigger via `lenis.on("scroll", ScrollTrigger.update)` and a single GSAP ticker RAF.
- **Reduced motion never initializes Lenis** and never creates scrub animations.

## Parallax

Depth is transform/opacity only. Background and large media lag (`data-speed` ≈ 0.85–0.95); foreground copy leads (≈ 1.03–1.10); gallery media counter-drifts ±6–10vw against its copy, halved on compact. No `background-attachment: fixed` and no layout-affecting properties.

## 3D — Expertise Scene

One signature WebGL set piece, lazy-loaded and disposable.

- **Renderer:** `WebGLRenderer` with `antialias`, `alpha`, ACES Filmic tone mapping, exposure 1.25, DPR capped 1.5 (desktop) / 1.2 (mobile).
- **Camera:** `PerspectiveCamera(28, …)` at `(-7.5, 7.2, 9.5)` looking at `(1.4, 0.2, -1.6)`; cropped, staged, never centered or wide-FOV.
- **Geometry:** high-segment `CylinderGeometry(0.36,0.36,1,64)` as a single `InstancedMesh`; 26×18 field, spacing 0.82; mixed short pucks and tall columns; tight red-orange HSL jitter.
- **Material:** `MeshPhysicalMaterial`, glossy/lacquered — roughness ≤ 0.30, clearcoat ~1.0, low emissive; never `MeshBasicMaterial`, never mostly-emissive.
- **Lighting:** three layers — ambient ember, a key spotlight, a moving warm-white hot point light (drives changing specular), and a red rim.
- **Scroll mapping:** local ScrollTrigger `scrub` → `setProgress(p)` lerps field position/rotation, camera position/lookAt, and hot-light position. Text stays stable; the field does most of the movement; the field never spins.
- **Lifecycle:** IntersectionObserver (`rootMargin: 600px`) + dynamic `import()` boot; render-on-demand (no permanent RAF unless extremely subtle idle drift); `ResizeObserver` resize; full `dispose()` of geometry, material, renderer, and canvas.

## Mouse Interaction

- Pointer parallax (rAF-coalesced) translates hero type and glass cards ±4–10px and rotates ±0.6° toward the cursor (300ms, expressive easing).
- In Expertise, the pointer nudges camera ±0.4 and field rotation.y ±0.03, layered under scroll so scroll always dominates.
- Magnetic primary CTAs translate ≤6px toward the cursor (100ms); project media tilts ±0.8° (100ms).
- The About portrait crossfades grayscale→orange on hover **and** focus (300ms, expressive).
- All pointer effects are disabled on coarse pointers and under reduced motion.

## Components

Initial UI kit: Button, GlassCard, Tag, SplitHeading. One CSS Module per component or section. Raw values in component CSS require a same-line `/* QA exception: reason */` comment. The Expertise scrim vignette is a documented QA exception.

## Motion

GSAP is imported and registered only through `src/lib/gsap.ts`; Lenis only through `src/lib/lenis.ts`; Three.js only through the dynamically imported `ExpertiseCylinderScene.ts`. Every animation starts with the reduced-motion guard and animates transform and opacity only. Timing maps to motion tokens: hover 0.1s, transition 0.3s, layout 0.6s, hero 1s; easings `EASE_EXPRESSIVE` = `cubic-bezier(0.16,1,0.3,1)` and `EASE_EMPHASIZED` = `cubic-bezier(0.2,0,0,1)`.

## Assets

Required public assets live in `public/assets/` with fixed filenames (build-guide §8). Originals may remain elsewhere, but public filenames must not be renamed once referenced. The WebGL scene uses no external textures or environment maps in v3d.1.

## Quality Bar

Day-one setup must pass the extended ten-check 3D gate: build (Three.js off the critical chunk), fonts, tokens, assets, GSAP, Lenis, lazy Three.js, Expertise scene behavior, reduced-motion (3D), and public deploy with LCP < 2.5s. The hero stays WebGL-free to protect LCP and the 0–5s scan. Section work must pass the recruiter-grade checks (build-guide §10) before being called ready.
