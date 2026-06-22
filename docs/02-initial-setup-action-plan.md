# Vanguard Portfolio 3D — Initial Setup Action Plan

**Version:** setup-3d.1 · companion to `01-project-detail-and-framework.md` (3d.1)
**Scope:** empty folder → deployed skeleton with tokens, fonts, GSAP, **Lenis**, and a **lazy Three.js Expertise scene** wired
**Supersedes:** `portfolio-initial-project-setup.md` §1.2 deferrals for Lenis/Three (now in scope, lazy — see deliverable 1 §0)

---

## 1. Prerequisites

| Tool       | Version           | Check                        |
| ---------- | ----------------- | ---------------------------- |
| Node.js    | ≥ 20.9 LTS        | `node -v`                    |
| pnpm       | ≥ 9               | `corepack enable && pnpm -v` |
| Git        | recent            | `git -v`                     |
| Vercel CLI | latest (optional) | `pnpm dlx vercel -v`         |

## 2. Scaffold

```bash
pnpm create next-app@latest vanguard-portfolio \
  --typescript --app --eslint --no-tailwind --src-dir --import-alias "@/*"
cd vanguard-portfolio
pnpm add gsap @gsap/react lenis three
pnpm add -D prettier @types/three
git init && git add -A && git commit -m "chore: scaffold next 15 + gsap + lenis + three"
```

Turbopack prompt → **Yes**. (`three` and `@types/three` are the only additions vs the v1 plan.)

## 3. Project structure

```txt
src/
  app/
    layout.tsx          fonts, metadata, <html data-theme="dark">
    page.tsx            server component; section order
    globals.css         imports tokens.css; reset; focus ring; Lenis/native-scroll guard
  components/
    sections/           Loader Intro Hero About Expertise Mvp Projects Contact
    ui/                 Button GlassCard Tag SplitHeading
  lib/
    gsap.ts             single GSAP registration + reduced-motion guard
    lenis.ts            single Lenis init, wired to ScrollTrigger
    content.ts          verified copy/claims/URLs (one source of truth)
  components/sections/
    Expertise.tsx               sticky frame, lazy scene boot, local ScrollTrigger
    Expertise.module.css        layout + scrim (ref-match §6)
    ExpertiseCylinderScene.ts   Three.js scene (dynamic-import target only)
  styles/
    tokens.css          Vanguard custom properties (system §31) + day-one additions
public/
  assets/               asset-01..04 (png/webp) · asset-05 (mp4/webm + poster)
                        me-grayscale.png · me-orange.png · hero-photo.jpg
                        edgar-bonilla-resume.pdf · edgar-bonilla-resume-es.pdf
```

Copy assets into `public/assets/` with the **exact** names from build-guide §8 — links assume them.

## 4. Tokens — `src/styles/tokens.css`

Transcribe system §31 verbatim (primitives, light semantic aliases, `[data-theme="dark"]`, radius modes). Two honesty rules (setup §5): components consume **semantic** tokens only; any raw value in component CSS gets `/* QA exception: reason */`. Day-one additions:

```css
:root {
  --size-3: 12px;
  --size-4: 16px;
  --size-6: 24px;
  --size-8: 32px;
  --size-14: 56px;
  --radius-md: 2px;
  --radius-rounded-md: 4px;
  --radius-none-md: 0px;
  --stroke-width-default: 1px;
  --stroke-width-focus: 2px;
  --blur-glass: 4px;
  --duration-fast: 100ms;
  --duration-normal: 300ms;
  --duration-expressive: 600ms;
  --duration-slower: 1000ms;
  --easing-expressive: cubic-bezier(0.16, 1, 0.3, 1);
  --easing-emphasized: cubic-bezier(0.2, 0, 0, 1);
}
```

`globals.css` baseline — note the Lenis/native-scroll guard (ref-match §3):

```css
@import "./tokens.css" layer(tokens);

html {
  color-scheme: dark;
}
/* Lenis owns scroll; native smooth must be OFF while Lenis is active */
html.lenis,
html.lenis body {
  height: auto;
}
html:not(.lenis) {
  scroll-behavior: smooth;
}
html.lenis {
  scroll-behavior: auto;
}

body {
  background: var(--surface-bg-canvas);
  color: var(--text-default);
  font-family: var(--font-inter), system-ui, sans-serif;
  margin: 0;
}
:focus-visible {
  outline: var(--stroke-width-focus) solid var(--border-focus);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  html:not(.lenis) {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 5. Fonts & metadata — `src/app/layout.tsx`

```tsx
import { Syne, Inter } from "next/font/google";
import "@/styles/tokens.css";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: "700", variable: "--font-syne", display: "swap" });
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Edgar Bonilla G. — UI/UX Designer · Accessible Health, Wellness, Fitness & Endurance",
  description:
    "UI/UX case studies in healthcare, wellness, fitness and endurance — Osteóplus, Atlan Performance, and more. Remote-ready, bilingual ES/EN, Costa Rica.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${syne.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

Map in `tokens.css`: `--font-family-heading: var(--font-syne); --font-family-body: var(--font-inter);`.

## 6. GSAP foundation — `src/lib/gsap.ts`

```ts
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export const EASE_EXPRESSIVE = "expo.out"; // cubic-bezier(0.16,1,0.3,1) fallback
export const EASE_EMPHASIZED = "power4.inOut"; // cubic-bezier(0.2,0,0,1) fallback
export const DUR = { hover: 0.1, transition: 0.3, layout: 0.6, hero: 1 };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
```

## 7. Lenis — `src/lib/lenis.ts` (ref-match §4)

```ts
import Lenis from "lenis";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

let lenis: Lenis | null = null;

export function initLenis() {
  if (lenis || prefersReducedMotion()) return lenis; // never run Lenis under reduced motion

  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  document.documentElement.classList.add("lenis"); // activates the native-scroll guard

  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  return lenis;
}

export function destroyLenis() {
  lenis?.destroy();
  lenis = null;
  document.documentElement.classList.remove("lenis");
}
```

App-level boot (e.g. a `ScrollProvider` mounted in `page.tsx`'s tree or `Loader` onComplete) — **strict order** (ref-match §4):

```ts
useGSAP(() => {
  if (prefersReducedMotion()) return;
  initLenis();
  // initParallax(); initScrollTint();  // register page-wide effects here
  requestAnimationFrame(() => ScrollTrigger.refresh());
}, []);
```

## 8. Three.js Expertise scene

### 8.1 `src/components/sections/ExpertiseCylinderScene.ts`

Dynamic-import target only — never statically imported (keeps Three off the critical bundle). Implements ref-match §7–§16:

```ts
import * as THREE from "three";

export function createExpertiseCylinderScene(host: HTMLElement) {
  const isMobile = host.clientWidth < 768;
  const scene = new THREE.Scene();

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  host.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(isMobile ? 34 : 28, 1, 0.1, 80);
  camera.position.set(isMobile ? -5.2 : -7.5, isMobile ? 6.4 : 7.2, isMobile ? 10.5 : 9.5);

  // lighting (ref-match §11)
  scene.add(new THREE.AmbientLight("#2a0500", 0.18));
  const key = new THREE.SpotLight("#ff3b12", 38, 24, Math.PI * 0.28, 0.75, 1.4);
  key.position.set(-5, 8, 5);
  scene.add(key, key.target);
  const hot = new THREE.PointLight("#fff2c7", 85, 5.5, 2);
  hot.position.set(1.2, 2.1, 1.6);
  scene.add(hot);
  const rim = new THREE.PointLight("#ff1600", 18, 18, 2);
  rim.position.set(7, 4, -6);
  scene.add(rim);

  // field (ref-match §9, §12)
  const field = new THREE.Group();
  field.rotation.set(-0.18, 0, -0.12);
  field.position.set(1.8, -1.3, 0.6);
  scene.add(field);

  const cols = isMobile ? 16 : 26,
    rows = isMobile ? 12 : 18,
    spacing = 0.82;
  const count = cols * rows;
  const geometry = new THREE.CylinderGeometry(0.36, 0.36, 1, 64, 1, false);
  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#ff2a08"),
    roughness: 0.22,
    metalness: 0.38,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    emissive: new THREE.Color("#260300"),
    emissiveIntensity: 0.08,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const dummy = new THREE.Object3D();
  const rand = (a: number, b: number) => a + Math.random() * (b - a);
  const getHeight = () => (Math.random() < 0.45 ? rand(0.12, 0.35) : rand(0.8, 3.4));

  let i = 0;
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++) {
      const h = getHeight();
      const x = (c - cols / 2) * spacing + rand(-0.08, 0.08);
      const z = (r - rows / 2) * spacing + rand(-0.08, 0.08);
      dummy.position.set(x, h / 2, z);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(
        i,
        new THREE.Color().setHSL(rand(0.015, 0.035), rand(0.86, 1.0), rand(0.34, 0.52)),
      );
      i++;
    }
  field.add(mesh);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const render = () => renderer.render(scene, camera);

  function setProgress(progress: number) {
    // ref-match §13
    const p = Math.max(0, Math.min(1, progress));
    field.position.x = lerp(3.2, -3.4, p);
    field.position.z = lerp(1.1, -0.8, p);
    field.rotation.z = lerp(-0.18, 0.08, p);
    field.rotation.x = lerp(-0.2, -0.11, p);
    camera.position.x = lerp(-7.5, -3.5, p);
    camera.position.y = lerp(7.2, 6.6, p);
    camera.position.z = lerp(9.5, 8.2, p);
    camera.lookAt(lerp(1.2, -0.8, p), 0.2, -1.3);
    hot.position.x = lerp(-2.5, 3.2, p);
    hot.position.z = lerp(2.0, -1.5, p);
    render();
  }

  function resize() {
    // ref-match §16
    const w = host.clientWidth,
      h = host.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    render();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  setProgress(0);

  function dispose() {
    // ref-match §16
    ro.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement);
  }

  return { setProgress, dispose };
}
```

### 8.2 `src/components/sections/Expertise.tsx` (ref-match §5, §13, §15, §17)

```tsx
"use client";
import { useEffect, useRef } from "react";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import styles from "./Expertise.module.css";
import { expertiseItems } from "@/lib/content";

type SceneApi = { setProgress: (p: number) => void; dispose: () => void };

export function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneApi | null>(null);

  // lazy boot
  useEffect(() => {
    let disposed = false,
      cleanup: (() => void) | undefined;
    const host = canvasHostRef.current,
      section = sectionRef.current;
    if (!host || !section) return;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const { createExpertiseCylinderScene } = await import("./ExpertiseCylinderScene");
        if (disposed) return;
        const api = createExpertiseCylinderScene(host);
        sceneRef.current = api;
        cleanup = api.dispose;
        if (prefersReducedMotion()) api.setProgress(0.55); // static composed frame
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(section);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  // local scrub
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: ({ progress }) => sceneRef.current?.setProgress(progress),
    });
    return () => trigger.kill();
  }, []);

  return (
    <section ref={sectionRef} className={styles.expertise} aria-labelledby="expertise-title">
      <div className={styles.stickyFrame}>
        <div ref={canvasHostRef} className={styles.canvasLayer} aria-hidden="true" />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.contentLayer}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>{"// EXPERTISE"}</p>
            <h2 id="expertise-title">
              Areas of
              <br />
              Specialisation.
            </h2>
          </header>
          <ol className={styles.list}>
            {expertiseItems.map((item, idx) => (
              <li key={item} className={styles.item}>
                <span className={styles.label}>{item}</span>
                <span className={styles.index}>{String(idx + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
```

### 8.3 `Expertise.module.css`

Use the ref-match §6 baseline verbatim (`.expertise min-height:220vh`, `.stickyFrame` sticky/`100svh`/`isolation:isolate`, `.canvasLayer` inset-0 z0, `.scrim` radial+dual-linear vignette z1, `.contentLayer` grid `minmax(220px,28vw) minmax(540px,1fr)` z2, `.list` 2-col, `.item` bordered rows, plus the `@media (max-width:900px)` single-column + stronger-scrim block). Any literal color in the scrim is a `/* QA exception: scrim vignette per ref-match §6 */`.

## 9. GSAP `SplitHeading` pattern — `src/components/ui/SplitHeading.tsx`

```tsx
"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, EASE_EXPRESSIVE, DUR, prefersReducedMotion } from "@/lib/gsap";

export function SplitHeading({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const split = new SplitText(ref.current, { type: "lines,chars", linesClass: "mask" });
      gsap.from(split.chars, {
        yPercent: 110,
        rotate: 4,
        stagger: 0.02,
        duration: DUR.layout,
        ease: EASE_EXPRESSIVE,
        scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <h2 ref={ref} aria-label={children}>
      <span aria-hidden="true">{children}</span>
    </h2>
  );
}
```

## 10. Page skeleton — `src/app/page.tsx`

```tsx
import { Loader } from "@/components/sections/Loader";
import { Intro } from "@/components/sections/Intro";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Mvp } from "@/components/sections/Mvp";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Loader />
      <main id="main">
        <Intro />
        <Hero /> {/* the only h1 */}
        <About /> {/* portrait crossfade + resume EN/ES */}
        <Expertise /> {/* lazy Three.js cylinder field */}
        <Mvp />
        <Projects /> {/* 3 rows; copy from lib/content.ts only */}
        <Contact />
      </main>
    </>
  );
}
```

Seed `lib/content.ts` with verified copy (build-guide §2/§6): name, hero sub-row, About lead, capability tags (`expertiseItems`), the four public URLs, mailto, LinkedIn. Components never hardcode claims (keeps the claim audit passable, build-guide §13).

## 11. Quality tooling

`package.json` scripts: `dev: next dev --turbopack`, `build`, `start`, `lint: next lint`, `format: prettier --write .`. `.prettierrc` → `{ "singleQuote": false, "semi": true }`. ESLint defaults from `create-next-app`.

## 12. First deploy (day one)

```bash
pnpm build
pnpm dlx vercel        # link → "vanguard-portfolio" → preview
pnpm dlx vercel --prod
```

Then in Vercel: (1) **Deployment Protection → OFF for Production** (the exact 401 that blocked the old Atlan preview, setup §10 / build-guide §1); (2) attach the production domain and assign/redirect (308) `portfolio-uiux-smoky.vercel.app` so resume and live site never diverge (build-guide check 15); (3) connect GitHub for preview-on-push.

## 13. Day-one verification — extended 3D gate

|   # | Check                   | Pass bar                                                                                                                        |
| --: | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
|   1 | `pnpm build`            | Zero errors; **critical** route JS ≤ 170KB gz (Three.js NOT in it — must be a separate async chunk)                             |
|   2 | Fonts                   | Syne/Inter self-hosted by `next/font`; no external font requests                                                                |
|   3 | Tokens                  | `<body>` computes `--surface-bg-canvas` etc.; no raw hex in component CSS without QA-exception                                  |
|   4 | Assets                  | All `public/assets/` load; both resume PDFs download                                                                            |
|   5 | GSAP                    | `SplitHeading` animates on scroll; reduced-motion → instant full text                                                           |
|   6 | **Lenis**               | Smooth scroll active; `html.lenis` set; native `scroll-behavior` not fighting scrub; reduced-motion → Lenis absent              |
|   7 | **Three.js lazy**       | Network shows the WebGL chunk fetched only as Expertise nears viewport (not on initial load)                                    |
|   8 | **Expertise scene**     | Cylinder field renders cropped by viewport; scroll moves field/camera/hot-light; field never spins; cleanly disposes on unmount |
|   9 | **Reduced motion (3D)** | No Lenis/scrub; static frame at `progress 0.55`; `h2`+list fully visible; no sticky jank on mobile                              |
|  10 | Deploy                  | Production URL public (no auth wall); Lighthouse skeleton ≥ 95 perf / 100 a11y; **LCP < 2.5s** mid-mobile (hero is type-only)   |

When all pass, continue with build-guide §11 step 3 (sections in order) then run build-guide checks 1–16 before calling the site recruiter-ready.

## 14. Decisions log

| Decision        | Choice                                          | Revisit when             |
| --------------- | ----------------------------------------------- | ------------------------ |
| Framework       | Next.js 15 App Router, TS                       | Never for v3d.1          |
| Styling         | Plain CSS + Vanguard tokens, CSS Modules        | Second contributor       |
| Animation       | GSAP 3.13+ via `@gsap/react`                    | —                        |
| Smooth scroll   | Lenis, native smooth disabled                   | —                        |
| 3D              | Three.js, lazy, single Expertise scene          | Second scene post-launch |
| Package manager | pnpm                                            | —                        |
| Hosting         | Vercel, prod protection off, alias = resume URL | —                        |
