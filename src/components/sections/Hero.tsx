"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { profile } from "@/lib/content";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import styles from "./Hero.module.css";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-hero-reveal]", {
        yPercent: 24,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.25,
      });
    },
    { scope: root },
  );

  return (
    <section className={styles.hero} ref={root}>
      <div className={styles.inner}>
        <h1 data-hero-reveal>{profile.headline}</h1>
        <p className={styles.scanline} data-hero-reveal>
          {profile.scanline}
        </p>
        <div className={styles.actions} data-hero-reveal>
          <Button href="#projects">View work</Button>
          <Button href={`mailto:${profile.email}`} variant="secondary">
            Contact
          </Button>
        </div>
      </div>
    </section>
  );
}
