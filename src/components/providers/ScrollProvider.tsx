"use client";

import { useEffect } from "react";
import { initLenis, destroyLenis } from "@/lib/lenis";
import { prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

export function ScrollProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    initLenis();
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      destroyLenis();
    };
  }, []);

  return children;
}
