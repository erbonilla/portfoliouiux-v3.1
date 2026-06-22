# Design System

## Overview

Vanguard is a premium, type-led portfolio system for Edgar Bonilla G. The canonical surface is a brand-orange full-bleed canvas with dark-glass panels, uppercase Syne display type, Inter body copy, tight 0-2px geometry, pill controls, and GSAP-powered scroll choreography.

The v3d.1 track adds Lenis-smoothed scroll, page-wide transform/opacity parallax, and one lazy Three.js cylinder-field set piece in Expertise without changing the token contract, WebGL-free hero, or recruiter scan path.

## Source Of Truth

1. `docs/03-DESIGN.md` governs tokens, type, color, layout, motion, assets, and quality gates.
2. `docs/04-PRODUCT.md` governs users, purpose, brand personality, anti-references, and accessibility principles.
3. `docs/01-project-detail-and-framework.md` governs the framework, architecture, performance budget, and 3D scroll model.
4. `docs/02-initial-setup-action-plan.md` governs scaffold, project structure, commands, and verification gates.
5. `CLAUDE.md` and `AGENTS.MD` preserve agent-facing repository rules.

## Color

- Brand canvas: `#FF4F18`.
- Dark glass surface: `#050505`.
- Dark border: `#262626`.
- Muted text: `#A3A3A3`.
- Text on brand: `#000000`.
- Accent: `#A08C6C`.

Approved contrast pairs only: `#FF4F18` on `#050505`, `#A3A3A3` on `#050505`, and `#000000` on `#FF4F18`. Project teals (`#14B8A6`, `#0E8A9A`, `#061A26`) appear only inside glass cards.

## Typography

- Display: Syne 700, uppercase, tight but not cramped.
- Body and UI: Inter 400 and 500.
- Fonts load only through `next/font/google`.
- The hero contains the only `h1`; Expertise uses a real `h2` with a stable `id`.

## Layout

Full-bleed, type-led, dark glass over orange canvas. Fixed section order: `Loader -> Intro -> Hero -> About -> Expertise -> Mvp -> Projects -> Contact`.

`src/app/page.tsx` remains a server component. Section components are client components. The hero is WebGL-free and photography-free.

## Motion

Lenis owns scroll interpolation. GSAP ScrollTrigger owns choreography. Animate transform and opacity only unless a documented exception exists. Every animation starts with the reduced-motion guard.

Timing maps to motion tokens: hover 0.1s, transition 0.3s, layout 0.6s, hero 1s. Easings: `EASE_EXPRESSIVE = expo.out` and `EASE_EMPHASIZED = power4.inOut`.

## 3D

Expertise is the only WebGL set piece. Three.js is imported only inside `src/components/sections/ExpertiseCylinderScene.ts`, reached only through dynamic `import()`.

The scene uses one high-segment cylinder `InstancedMesh`, ACES Filmic tone mapping, capped DPR, cropped off-center camera, moving hot light, render-on-demand, IntersectionObserver lazy boot, and full disposal on unmount.

## Assets

Required source assets are in `assets/`. Public runtime copies should land in `public/assets/` with stable filenames from the setup plan and build guide.

Current source assets include Osteoplus and Atlan mockups, Endurance Coach teaser video, brand logo/favicon, hero imagery, and English/Spanish resume PDFs.

## Quality Bar

Before calling the site recruiter-ready, pass build, fonts, tokens, assets, GSAP, Lenis, lazy Three.js, Expertise scene behavior, reduced-motion behavior, public deploy, and LCP checks. Three.js must stay out of the critical route JS.
