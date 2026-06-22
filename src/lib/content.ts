export const profile = {
  name: "Edgar Bonilla G.",
  role: "UI/UX Designer",
  headline: "EDGAR BONILLA G.",
  scanline:
    "UI/UX DESIGNER · ACCESSIBLE HEALTH · WELLNESS · FITNESS · ENDURANCE · COSTA RICA · REMOTE-READY",
  intro:
    "Accessible health, wellness, fitness and endurance product design with recruiter-grade proof.",
  about:
    "I design accessible digital products for health-adjacent teams, combining UX strategy, interface craft, and a coach's bias for measurable progress.",
  contactHeadline: "LET'S BUILD SOMETHING HEALTHY.",
  email: "erbonilla@outlook.com",
  linkedin: "https://www.linkedin.com/in/edgarbonillag",
  availability: "Remote-ready · Costa Rica (GMT-6) · ES/EN",
  resumes: {
    en: "/assets/edgar-bonilla-resume.pdf",
    es: "/assets/edgar-bonilla-resume-es.pdf",
  },
};

export const capabilities = [
  "Accessible product UX",
  "Healthcare and wellness flows",
  "Design systems",
  "Interaction design",
  "Research synthesis",
  "Frontend collaboration",
];

export const proofPoints = [
  "WCAG 2.2 AA target",
  "Bilingual ES/EN",
  "Remote-ready",
  "Health and endurance focus",
];

export const projects = [
  {
    title: "Osteoplus",
    eyebrow: "Flagship case study",
    summary:
      "Accessible physiotherapy product experience for patient trust, education, and conversion.",
    image: "/assets/asset-01-osteoplus-wide-duo.png",
    accent: "osteoplus",
    chips: ["Healthcare", "Accessibility", "PWA"],
    caseStudyUrl: "https://case-study-osteoplus.vercel.app",
    liveUrl: "https://osteoplus-v2-9.vercel.app/es",
  },
  {
    title: "Atlan Performance",
    eyebrow: "Fitness platform",
    summary: "A performance brand and product surface for coaching, trust, and training momentum.",
    image: "/assets/asset-03-atlan-wide-hero.png",
    accent: "atlan",
    chips: ["Fitness", "Brand system", "Responsive UI"],
    caseStudyUrl: "https://case-study-atlan.vercel.app/",
    liveUrl: "https://atlan-performance.vercel.app/",
  },
  {
    title: "Endurance Coach",
    eyebrow: "In progress",
    summary: "A quiet WIP track for endurance coaching research and product discovery.",
    image: "/assets/asset-05-endurance-coach-teaser-video.mp4",
    accent: "deep",
    chips: ["WIP", "Endurance", "Research"],
    notifyUrl: "mailto:erbonilla@outlook.com?subject=Endurance%20Coach%20updates",
  },
] as const;
