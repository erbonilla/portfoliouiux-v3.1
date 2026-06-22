"use client";

import { useEffect, useRef } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { capabilities } from "@/lib/content";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import styles from "./Expertise.module.css";

type ExpertiseScene = {
  setProgress: (progress: number) => void;
  dispose: () => void;
};

export function Expertise() {
  const root = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ExpertiseScene | null>(null);

  useEffect(() => {
    const hostNode = host.current;
    if (!hostNode) return;

    let disposed = false;

    const boot = async () => {
      const { createExpertiseCylinderScene } = await import("./ExpertiseCylinderScene");
      if (disposed || !host.current) return;
      scene.current = createExpertiseCylinderScene(host.current);
      scene.current.setProgress(prefersReducedMotion() ? 0.55 : 0);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void boot();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(hostNode);

    return () => {
      disposed = true;
      observer.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !root.current) return;

      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => scene.current?.setProgress(self.progress),
      });

      gsap.from("[data-expertise-item]", {
        opacity: 0,
        y: 28,
        ease: "expo.out",
        duration: 0.6,
        stagger: 0.06,
        scrollTrigger: {
          trigger: root.current,
          start: "top 65%",
          once: true,
        },
      });

      return () => trigger.kill();
    },
    { scope: root },
  );

  return (
    <section className={styles.expertise} ref={root} aria-labelledby="expertise-title">
      <div className={styles.sticky}>
        <div className={styles.canvasLayer} ref={host} aria-hidden="true" />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.content}>
          <div className={styles.title}>
            <p>{"// EXPERTISE"}</p>
            <SplitHeading id="expertise-title">Areas of Specialisation.</SplitHeading>
          </div>
          <ol className={styles.list}>
            {capabilities.map((capability, index) => (
              <li key={capability} data-expertise-item>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {capability}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
