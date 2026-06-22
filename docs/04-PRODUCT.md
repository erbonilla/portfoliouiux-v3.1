# Product

## Register

brand

## Users

Recruiters and design leaders evaluating Edgar Bonilla G. in a 30–60 second scan. They need fast proof of role fit, domain relevance, bilingual remote readiness, accessibility judgment, and case-study credibility across health, wellness, fitness, and endurance work.

## Product Purpose

This portfolio exists to position Edgar Bonilla G. as a senior, detail-oriented UI/UX designer for accessible health-adjacent digital products. Success means the page communicates premium craft quickly, routes visitors to verified public work, and keeps every claim traceable to approved source content. The 3D track raises the craft ceiling with one cinematic WebGL set piece and dimensional scroll — without slowing the scan or weakening any claim.

## Brand Personality

Type-led, disciplined, premium, kinetic, and accessible. The emotional target is confident design leadership: sharp enough for recruiters to remember, restrained enough for serious product teams to trust. The motion language is choreography for comprehension — controlled, not chaotic.

## Anti-references

Avoid generic SaaS landing pages, card-heavy template grids, beige editorial defaults, decorative gradient text, over-rounded surfaces, unverified claims, and anything that looks like a stock portfolio theme. Do not introduce Tailwind, a CMS, a second `h1`, hero photography, or hidden deployment walls.

**3D direction (supersedes the v1 blanket ban on Three.js/Lenis).** The v1 product brief deferred Three.js and Lenis entirely. That ban is lifted for v3d.1 and replaced with governed rules, because the project's `portfolio_expertise_reference_match_instructions.md` already implements a Three.js + Lenis Expertise scene. 3D is now allowed **only** under these constraints:

- **One** signature WebGL set piece (the Expertise cylinder field). No second scene in v1.
- Three.js is **lazy-loaded behind the loader / IntersectionObserver**, never on the critical path; it must not regress LCP.
- The **hero stays type-led and WebGL-free** to protect the 0–5s scan and LCP < 2.5s.
- **Lenis owns scroll**; native smooth scrolling is disabled while Lenis is active.
- Motion is **transform/opacity only**, controlled and never spinning; the field never becomes a decorative 3D wallpaper.
- **No post-processing/bloom** in v1 (optional, deferred); no environment maps or external textures.
- Reduced motion ships **no** Lenis, scrub, parallax, or crossfade — a static composed WebGL frame and fully visible text instead.

## Design Principles

1. Lead with recognizable design craft, not explanation.
2. Make every claim auditable through `src/lib/content.ts`.
3. Preserve the Vanguard token contract before adding component-level style or 3D.
4. Use motion — including scroll, parallax, and the WebGL camera move — to choreograph comprehension, never to hide content.
5. Keep 3D off the critical path: the first paint is type, not WebGL.
6. Keep the scan path recruiter-grade: identity, credibility, case studies, contact.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Preserve focus-visible outlines, approved contrast pairs, semantic heading order, reduced-motion fallbacks, icon labels, and real download links. Decorative media — including the WebGL canvas and scrim — remains hidden from assistive tech (`aria-hidden`), while meaningful portrait content uses a combined alt strategy. The Expertise heading and capability list are real DOM, readable and focusable with or without WebGL. Reduced-motion users get the full content with a static scene and no scroll hijacking.
