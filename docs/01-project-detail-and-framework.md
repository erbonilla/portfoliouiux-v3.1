# Vanguard Portfolio 3D — Project Detail Description & Framework

**Version:** 3d.1 · supersedes the v1 2D track for animation/scroll/3D scope only
**Visual authority:** `portfolio-premium-uiux-design-system.md` (alpha.1) — tokens are consumed, never overridden
**Content authority:** `portfolio-recruiter-grade-build-guide.md` (alpha.3) §2/§6/§8 — every claim and URL traces here
**3D authority:** `portfolio_expertise_reference_match_instructions.md` — renderer, camera, material, lighting, scroll-mapping, lazy-load
**Targets:** WCAG 2.2 AA · `prefers-reduced-motion` honored everywhere · type-led hero protects the 0–5s scan

---

## 0. Decision note — reconciling the 3D request with v1 anti-references

The v1 documents (`PRODUCT.md` anti-references, `portfolio-initial-project-setup.md` §1.2 "Deferred, deliberately", decisions log "3D: None in v1") **explicitly forbade Three.js and Lenis.** That stance was correct _for v1_ and is not silently discarded here.

It is superseded — deliberately and only for animation/scroll/3D scope — because the project's own newer working document, `portfolio_expertise_reference_match_instructions.md`, already introduces a **Three.js + Lenis pinned WebGL "Expertise" scene** on feature branches `feat/expertise-editorial-parallax-depth` and `feat/expertise-reference-match`, matched to a cinematic WebGL reference (`mohamedshehata.net`). The 3D request is therefore an in-progress evolution, not an invention.

What carries forward **unchanged** from v1: the Vanguard token contract, WCAG 2.2 AA, the type-led WebGL-free hero, claim auditability through `src/lib/content.ts`, the fixed section order, reduced-motion fallbacks, and the resume-parity URL rule. What changes: one signature WebGL scene is added, Lenis owns scroll interpolation, parallax and GSAP scrub run page-wide, and the JS budget is re-cut (see §3) to keep Three.js _off the critical path_ exactly as build-guide §4 prescribed ("Add later behind loader").

Nothing below is guessed. Where a value is taken from a source it is cited inline. No new copy, claim, URL, or asset is introduced.

---

## 1. What this is

A single, type-led, full-bleed landing page for **Edgar Bonilla G. — UX/UI Designer · Accessible Health · Wellness · Fitness · Endurance** (build-guide §2), rebuilt as a **3D-scrollable experience**: Lenis-smoothed scroll drives GSAP ScrollTrigger choreography across every section, lightweight transform/opacity parallax gives the page depth, and one pinned **Three.js cylinder-field set piece** (the Expertise scene) is the single heavy WebGL moment. The recruiter still gets the 30–60s scan (build-guide §3); the 3D is choreography for comprehension, never decoration (system §4.8).

## 2. Framework

| Layer         | Choice                                                              | Why (grounded)                                                                     |
| ------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| App           | **Next.js 15 App Router + TypeScript**                              | Every live property is already Next.js on Vercel (setup §1.2); one deploy model.   |
| Styling       | **Plain CSS + CSS Modules + Vanguard custom properties**            | System §31 handoff is custom properties; no Tailwind (token purity, setup §1.2).   |
| Fonts         | **`next/font/google`** Syne 700 / Inter 400·500                     | Self-host + preload, no swap (setup §6; DESIGN.md Typography).                     |
| Animation     | **GSAP 3.13+ via `@gsap/react`** (ScrollTrigger, SplitText)         | Official React integration; `useGSAP` avoids the StrictMode double-run (setup §7). |
| Smooth scroll | **Lenis**                                                           | Owns scroll interpolation; required by the Expertise scrub (ref-match §3–4).       |
| 3D            | **Three.js**, lazy-loaded behind the loader / IntersectionObserver  | Tier-3 deferred; must not block first load (ref-match §15).                        |
| Hosting       | **Vercel**, protection OFF in prod, alias matched to the resume URL | Avoid the 401 wall (setup §10; build-guide §10 check 11/15).                       |

**Deferred still:** CMS (content is code), post-processing/bloom (ref-match §19 optional), any second WebGL scene, light mode (dark canonical, system §2).

## 3. Performance budget — re-cut for 3D

The v1 single budget (≤250KB gz JS) cannot absorb Three.js (~150KB+ gz) on the critical path. Split it:

| Bucket                          | Budget (gz) | Contents                                                      | Gate                                                                                                                                               |
| ------------------------------- | ----------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Critical (initial route JS)** | **≤ 170KB** | React + GSAP + ScrollTrigger/SplitText + Lenis + section code | Loaded before LCP; hero is WebGL-free so **LCP < 2.5s** mid-mobile holds (build-guide §4).                                                         |
| **Deferred WebGL chunk**        | **≤ 180KB** | Three.js + `ExpertiseCylinderScene`                           | `import()`-split, fired by IntersectionObserver `rootMargin:"600px"` only when Expertise nears viewport (ref-match §15). Never counts against LCP. |
| **Idle**                        | n/a         | Optional bloom (ref-match §19)                                | Not in v3d.1.                                                                                                                                      |

Hard rules: transform/opacity only in animation (system §21, build-guide §7); DPR capped at 1.5 desktop / 1.2 mobile (ref-match §7, §18); render-on-demand, not a permanent RAF loop (ref-match §14); reduced-motion never ships Lenis or scrub (ref-match §17).

---

## 4. Page architecture & global scroll system

**Section order (fixed):** `Loader → Intro → Hero → About → Expertise(3D) → MVP → Projects → Contact`.
This keeps About first for the coach-turned-designer story (build-guide §6.2) and places the WebGL set piece immediately after it. Ref-match §2 documents the alternative (Expertise _before_ About, matching the reference rhythm); it's a one-line swap in `page.tsx` if storytelling priority changes.

`page.tsx` stays a **server component**; all sections are `"use client"` (DESIGN.md Layout).

### 4.1 Scroll ownership (Lenis ⇄ ScrollTrigger)

Lenis owns interpolation; native `scroll-behavior: smooth` is **disabled** while Lenis is active to avoid stepped scrub (ref-match §3). Init order is strict (ref-match §4): `initLenis()` → register parallax/tint → `requestAnimationFrame(() => ScrollTrigger.refresh())`. Lenis config (ref-match §4): `lerp ≈ 0.1`, `wheelMultiplier ≈ 1`, `lenis.on("scroll", ScrollTrigger.update)`, driven by a single GSAP ticker RAF.

### 4.2 Parallax model (page-wide, cheap)

Depth without WebGL: elements tagged `data-speed` translate on scroll progress via one ScrollTrigger reading Lenis. Target ranges (transform-only): background/large media `0.85–0.95` (lags), foreground copy `1.03–1.10` (leads), portrait/media counter-drift `±6–10vw` in the gallery, **halved on compact** (build-guide §6.3). No `background-attachment: fixed`, no layout-affecting props.

### 4.3 Pointer parallax (mouse, global + scene-local)

A throttled `pointermove` (rAF-coalesced) yields normalized `(mx,my) ∈ [-1,1]`. Global: hero type and glass cards translate `±(4–10)px` and rotate `±0.6°` toward the cursor (transition 300ms, `expo.out`). Scene-local (Expertise): `(mx,my)` nudges `camera.position` by `±0.4` and the field `rotation.y` by `±0.03`, layered _under_ scroll progress so scroll always dominates (ref-match §13 "text stable, field moves"). Disabled on coarse pointers and under reduced motion.

---

## 5. Section-by-section specification

Notation for animation specs — **target · type · duration · easing · delay · stagger · callback**. Durations map to motion tokens (system §14/§21): hover **0.1s**, transition **0.3s**, layout **0.6s**, hero **1.0s**; `EASE_EXPRESSIVE = cubic-bezier(0.16,1,0.3,1)` / GSAP `expo.out`; `EASE_EMPHASIZED = cubic-bezier(0.2,0,0,1)`.

### 5.1 Loader

- **Structure:** fixed full-bleed `#050505` overlay (`z-index` top of stack, system §12.3), centered Syne wordmark mask; covers font swap + WebGL warm-up.
- **Variants/states:** `loading` (counter 0→100, optional) → `revealing` → `done` (`pointer-events:none`, removed from a11y tree).
- **Lighting/color:** brand `#FF4F18` hairline progress on near-black; text `--text-brand`.
- **Animation specs:**
  - Wordmark chars · fade+slide (`y 110%→0`, `opacity 0→1`) · 0.6s · `expo.out` · delay 0 · stagger 0.02 · onStart lock body scroll.
  - Overlay panel · slide-up (`yPercent 0→-100`) · 1.0s (hero) · `EASE_EMPHASIZED` · delay 0.2s · — · **onComplete:** unlock Lenis, `ScrollTrigger.refresh()`, fire hero entrance.
- **Reduced motion:** no counter/slide; overlay opacity 1→0 in 0.3s, then removed.

### 5.2 Intro

- **Structure:** thin full-bleed brand band; oversized Syne kicker establishing the orange canvas before content.
- **Animation:** kicker line · clip-reveal (`clip-path inset(0 100% 0 0)→inset(0)`) · 0.6s · `expo.out` · ScrollTrigger `start:"top 85%" once`. Parallax `data-speed:0.92`.

### 5.3 Hero — the only `h1` (type-led, **WebGL-free**)

- **Structure:** "EDGAR BONILLA G." `display/lg` fluid clamp, 2–3 masked lines, char-split (build-guide §6.1). Sub-row `label/md`: `UI/UX DESIGNER · ACCESSIBLE HEALTH · WELLNESS · FITNESS · ENDURANCE · COSTA RICA · REMOTE-READY` (verbatim, build-guide §6.1). No photography in hero (§6.1).
- **Mouse:** pointer parallax on the heading (`±8px`, `±0.6°`) + per-line depth offset; magnetic primary CTA (translate toward cursor ≤6px, 0.1s hover).
- **Variants/states:** CTA `default/hover/focus-visible/active`; focus ring `--border-focus` 2px, offset 2px (setup §5).
- **Color/lighting:** `--text-brand` on `--surface-bg-canvas`; flat (no WebGL) to guarantee LCP.
- **Animation specs:**
  - Heading chars · slide+rotate (`yPercent 110→0`, `rotate 4→0`) · 0.6s · `expo.out` · delay 0.1s · stagger 0.02 · onComplete reveal sub-row.
  - Sub-row · fade+slide (`y 16→0`) · 0.3s · `expo.out` · delay +0.25s.
  - CTAs · fade+scale (`scale 0.96→1`) · 0.3s · `EASE_EMPHASIZED` · stagger 0.06.
- **A11y:** real `<h1>`; char spans `aria-hidden`, `aria-label` carries full text (setup §7 pattern).

### 5.4 About — portrait crossfade + parallax

- **Structure:** lead paragraph (resume-tightened, build-guide §6.2 / brief §3), glass portrait card, capability tags, resume buttons, experience strip.
- **Portrait module (signature micro-interaction):** `me-grayscale.png` default; on **hover _and_ focus** crossfades to `me-orange.png` (both 1672×941, pixel-aligned) — "the brand igniting" (build-guide §6.2/§8). Second image `aria-hidden`, one combined alt; preload `me-orange` on About enter.
  - **Animation:** orange layer · opacity 0→1 · **0.3s** · `EASE_EXPRESSIVE` · no delay · callback none. **Reduced motion:** no crossfade; orange shown statically once page passes 50% scroll (build-guide §7).
- **Parallax:** portrait card `data-speed:0.9`, copy column `1.05` (counter-drift).
- **Resume buttons:** secondary "Resume — EN" → `/assets/edgar-bonilla-resume.pdf`; muted "CV — ES" → `/assets/edgar-bonilla-resume-es.pdf`; real `<a download>` (build-guide §6.2).
- **Tags/strip:** SplitHeading on section title; tags fade+slide 0.3s `expo.out` stagger 0.04 on `start:"top 75%"`.

### 5.5 Expertise — the Three.js cylinder-field set piece

Full scene spec in §6. Section-level behavior:

- **Structure (ref-match §5):** tall scroll region (`min-height:220vh`) with a `position:sticky; top:0; height:100svh; overflow:hidden; isolation:isolate` frame. Three stacked layers: `canvasLayer` (z0, `aria-hidden`), `scrim` (z1, `aria-hidden`, the radial+dual-linear vignette, ref-match §6), `contentLayer` (z2).
- **Content (ref-match §5):** eyebrow `// EXPERTISE`; `<h2 id="expertise-title">Areas of<br/>Specialisation.</h2>`; an `<ol>` of capability items rendered with right-aligned 2-digit indices. Items source from `content.ts` (resume capabilities, build-guide §6.2) — no new claims.
- **Layout (ref-match §6):** `grid-template-columns: minmax(220px,28vw) minmax(540px,1fr)`; left dark negative space for the title, list floats over the WebGL world; readable without a solid card.
- **Mouse:** scroll drives the camera/field/hot-light; pointer adds the subtle camera nudge (§4.3). Text stays stable (ref-match §13).
- **Scroll mapping:** local ScrollTrigger `start:"top top" end:"bottom bottom" scrub:true` → `scene.setProgress(p)` (table in §6.4).
- **Reduced motion (ref-match §17):** no Lenis, no scrub; render a static composed frame at `setProgress(0.55)`; `min-height:auto`, sticky→relative; text fully visible.
- **Mobile (ref-match §18):** single-column list, stronger scrim, lower density + DPR, no heavy horizontal camera drift.

### 5.6 MVP

- **Structure:** compact value/credibility strip bridging About→Projects (positioning proof, build-guide §3 5–30s window).
- **Animation:** rule-draw `scaleX 0→1` (transform-origin left) · 0.6s · `expo.out` · stagger 0.08; metrics count via opacity only (no layout). Parallax `data-speed:1.03`.

### 5.7 Projects gallery — 3 rows, scrub parallax (signature)

- **Structure (build-guide §6.3):** Row 1 Osteóplus (image-left, flagship), Row 2 Atlan (image-right), Row 3 Endurance Coach (image-left, WIP). Each: eyebrow, `heading/h3`, one-liner, chips, buttons — all from `content.ts`.
- **Mouse:** media tilt toward cursor (`±0.8°`, 0.1s hover); button `View case study` wipe→`location.assign` (build-guide §7); "Live product" muted secondary.
- **Variants/states:** card `default/hover` (border `--border-default`→`--border-brand` on highlight, system §19.3); WIP row has **zero feature claims** + "Notify me" mailto → `erbonilla@outlook.com` (build-guide §6.3/§13).
- **Color/lighting:** project teals only inside glass cards — Osteóplus `#14B8A6`, Atlan product `#0E8A9A`, Atlan case study `#061A26` (build-guide §5).
- **Animation specs:**
  - Media · scrub parallax (`x ±6–10vw`, halved compact) · scrub:true · linear · ScrollTrigger pinned per row.
  - Copy block · counter-drift (`x ∓` of media) · scrub · linear.
  - Row boundary rule · draw (`scaleX 0→1`) · 0.6s · `expo.out` · `start:"top 70%" once`.
  - View button wipe · `clip-path` sweep · 0.3s · `EASE_EMPHASIZED` · **onComplete:** `location.assign(url)` (works JS-off via real `<a>` fallback, build-guide §10).
- **Links (build-guide §6.3, must resolve 200):** Osteóplus `case-study-osteoplus.vercel.app` / `osteoplus-v2-9.vercel.app/es`; Atlan `https://case-study-atlan.vercel.app/` / `https://atlan-performance.vercel.app/`.

### 5.8 Contact

- **Structure:** "LET'S BUILD SOMETHING HEALTHY." (build-guide §6.4); primary mailto `erbonilla@outlook.com`; secondary LinkedIn `linkedin.com/in/edgarbonillag`, Resume EN, CV ES; availability "Remote-ready · Costa Rica (GMT-6) · ES/EN". Phone stays on PDFs only.
- **Animation:** SplitHeading entrance 0.6s `expo.out`; links fade+slide stagger 0.06.

---

## 6. Three.js scene spec — `ExpertiseCylinderScene`

All values are the project's own (ref-match §7–§16). Tune within the documented ranges.

### 6.1 Renderer (ref-match §7)

`WebGLRenderer({ antialias:true, alpha:true, powerPreference:"high-performance" })`; `setPixelRatio(min(DPR, 1.5))`; `outputColorSpace = SRGBColorSpace`; `toneMapping = ACESFilmicToneMapping`; `toneMappingExposure = 1.25`. ACES gives the red/orange highlights cinematic compression — lit object, not flat emissive.

### 6.2 Camera angle (ref-match §8 — highest-impact)

`PerspectiveCamera(28, w/h, 0.1, 80)`; `position(-7.5, 7.2, 9.5)`; `lookAt(1.4, 0.2, -1.6)`. Tune FOV 24–32, x −8.5..−3.0, y 6.2..8.4, z 8.0..11.0, lookAt.x −1.0..1.8 / y 0.0..0.6 / z −2.0..0.6. **Do not** widen FOV (game-like), center the camera, or fix the crop by scaling cylinders.

### 6.3 Geometry, distribution, material, lighting

- **Geometry (ref-match §9):** `CylinderGeometry(0.36,0.36,1,64,1,false)` — unit height, scaled per instance; high radial segments for smooth glossy caps. Field `cols 26 / rows 18`, `spacing 0.82` (wider than crop). Height: 45% short pucks `0.12–0.35`, else `0.8–3.4`. Per-instance via `InstancedMesh` (one mesh, never many). Color jitter `HSL(0.015–0.035, 0.86–1.0, 0.34–0.52)` — tight red-orange.
- **Material (ref-match §10):** `MeshPhysicalMaterial({ color:"#ff2a08", roughness:0.22, metalness:0.38, clearcoat:1.0, clearcoatRoughness:0.08, emissive:"#260300", emissiveIntensity:0.08 })`. Keep roughness ≤0.30, not mostly-emissive, never `MeshBasicMaterial`.
- **Lighting (ref-match §11) — 3 layers:** `AmbientLight("#2a0500",0.18)`; **key** `SpotLight("#ff3b12",38,24,π·0.28,0.75,1.4)` at `(-5,8,5)`→origin; **hot** `PointLight("#fff2c7",85,5.5,2)` at `(1.2,2.1,1.6)` (the moving specular source); **rim** `PointLight("#ff1600",18,18,2)` at `(7,4,-6)`. Optional motivated hot sphere (`SphereGeometry(0.08)`, `MeshBasicMaterial "#fff2c7"`) — use sparingly.
- **Scene group (ref-match §12):** parent `Group` holds the `InstancedMesh`; `rotation.x:-0.18, rotation.z:-0.12, position(1.8,-1.3,0.6)`. Field must be cropped by viewport edges.

### 6.4 Scroll → camera/field/light mapping (ref-match §13)

`setProgress(p∈[0,1])` lerps every value, then `render()`:

| Target              | Start (p=0) | End (p=1)            |
| ------------------- | ----------- | -------------------- |
| `field.position.x`  | 3.2         | −3.4                 |
| `field.position.z`  | 1.1         | −0.8                 |
| `field.rotation.z`  | −0.18       | 0.08                 |
| `field.rotation.x`  | −0.20       | −0.11                |
| `camera.position.x` | −7.5        | −3.5                 |
| `camera.position.y` | 7.2         | 6.6                  |
| `camera.position.z` | 9.5         | 8.2                  |
| `camera.lookAt.x`   | 1.2         | −0.8 (y 0.2, z −1.3) |
| `hot.position.x`    | −2.5        | 3.2                  |
| `hot.position.z`    | 2.0         | −1.5                 |

Motion rules: text stable; field moves most; camera subtle but visible; moving hot light = changing specular; **never spin** the field.

### 6.5 Loop, lazy-load, lifecycle

- **Render-on-demand (ref-match §14):** `render()` after init, resize, each progress update, and the reduced-motion static setup. Optional idle drift `field.rotation.z += sin(time)*0.00003` only if perf stays clean.
- **Lazy-load (ref-match §15):** `IntersectionObserver({rootMargin:"600px 0px"})` → `await import("./ExpertiseCylinderScene")` → `createExpertiseCylinderScene(host)`; guard against unmount (`disposed` flag).
- **Resize/dispose (ref-match §16):** `ResizeObserver` updates `camera.aspect`/projection, `renderer.setSize(w,h,false)`, `render()`. Dispose: disconnect observers, `geometry.dispose()`, `material.dispose()`, `renderer.dispose()`, remove canvas.

---

## 7. Mouse-interaction catalogue

| Interaction               | Target                 | Type                                    | Duration       | Easing            | Notes                                                 |
| ------------------------- | ---------------------- | --------------------------------------- | -------------- | ----------------- | ----------------------------------------------------- |
| Pointer parallax (global) | hero type, glass cards | translate ±4–10px, rotate ±0.6°         | 0.3s follow    | `expo.out`        | rAF-coalesced; off on coarse pointer / reduced motion |
| Pointer parallax (scene)  | camera, field          | `camera ±0.4`, `field.rotation.y ±0.03` | per-frame lerp | linear            | layered under scroll progress                         |
| Magnetic CTA              | primary buttons        | translate ≤6px toward cursor            | 0.1s           | `expo.out`        | resets on leave                                       |
| Card tilt                 | project media          | rotate ±0.8°                            | 0.1s           | `expo.out`        | transform-only                                        |
| Portrait crossfade        | About portrait         | opacity 0→1                             | 0.3s           | `EASE_EXPRESSIVE` | hover **and** focus; static fallback                  |
| View wipe                 | gallery button         | clip-path sweep                         | 0.3s           | `EASE_EMPHASIZED` | onComplete `location.assign`                          |
| Focus ring                | all focusables         | outline                                 | instant        | —                 | `--border-focus` 2px, offset 2px                      |

---

## 8. Colors & lighting summary

- **Canvas/surfaces:** brand `#FF4F18` full-bleed; `neutral/950 #050505` glass; `neutral/800 #262626` border; `neutral/400 #A3A3A3` muted; on-brand text `#000000`; accent `#A08C6C` (system §3, DESIGN.md). Glass recipe: `surface/bg/default` fill, `border/default` (→`border/brand` highlighted), `blur/glass 4px`, `shadow lg/md` (system §19.3).
- **Approved contrast pairs only (system §22):** `#FF4F18`/`#050505` 6.20:1, `#A3A3A3`/`#050505` 8.08:1, `#000000`/`#FF4F18` 6.38:1.
- **WebGL palette:** tight red-orange cylinders, warm-white moving hot light, ACES exposure 1.25 — controlled dark, not underpowered (ref-match §6 note, §11).
- **Project teals** appear only inside glass cards (build-guide §5).

## 9. Accessibility across the 3D layer

WebGL canvas + scrim are `aria-hidden`; the Expertise content (`h2`, `ol`) is real DOM in correct heading order (hero owns the only `h1`). Reduced motion removes Lenis/scrub/crossfade/parallax and renders the static WebGL frame (ref-match §17). All controls keep `focus-visible`; portrait uses combined-alt strategy; resume links are real `<a download>`; gallery View buttons work JS-off (build-guide §10). Status never relies on color alone (system §22).

## 10. Decisions log (3D track)

| Decision        | Choice                                                             | Revisit when                                      |
| --------------- | ------------------------------------------------------------------ | ------------------------------------------------- |
| 3D scope        | One pinned WebGL set piece (Expertise); page-wide parallax + Lenis | Second scene only post-launch, profiled           |
| Smooth scroll   | Lenis owns interpolation; native smooth disabled                   | —                                                 |
| WebGL loading   | Lazy via IntersectionObserver + dynamic import, behind loader      | —                                                 |
| Hero            | Type-led, WebGL-free (protects LCP)                                | Never for v3d.1                                   |
| Budget          | Critical ≤170KB / deferred WebGL ≤180KB gz                         | If Three core shrinks                             |
| Post-processing | None (bloom optional, deferred)                                    | After perf headroom confirmed                     |
| Section order   | About before Expertise                                             | Swap to ref rhythm if storytelling de-prioritized |
