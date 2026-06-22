import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const EASE_EXPRESSIVE = "expo.out";
export const EASE_EMPHASIZED = "power4.inOut";
export const DUR = {
  hover: 0.1,
  transition: 0.3,
  layout: 0.6,
  hero: 1,
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, useGSAP };
