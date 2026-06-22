"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Tag } from "@/components/ui/Tag";
import { capabilities, profile, proofPoints } from "@/lib/content";
import styles from "./About.module.css";

export function About() {
  return (
    <section className={styles.about} aria-labelledby="about-title">
      <div className={styles.copy} data-speed="1.05">
        <SplitHeading id="about-title">Design for healthier digital momentum.</SplitHeading>
        <p>{profile.about}</p>
        <div className={styles.tags}>
          {capabilities.map((capability) => (
            <Tag key={capability}>{capability}</Tag>
          ))}
        </div>
        <div className={styles.actions}>
          <Button href={profile.resumes.en} download variant="secondary">
            Resume - EN
          </Button>
          <Button href={profile.resumes.es} download variant="muted">
            CV - ES
          </Button>
        </div>
      </div>
      <GlassCard className={styles.portrait} data-speed="0.9">
        <Image
          src="/assets/me-grayscale.png"
          alt="Edgar Bonilla portrait"
          fill
          sizes="(max-width: 760px) 100vw, 32rem"
        />
        <Image
          src="/assets/me-orange.png"
          alt=""
          aria-hidden="true"
          className={styles.orange}
          fill
          sizes="(max-width: 760px) 100vw, 32rem"
        />
      </GlassCard>
      <ul className={styles.proof}>
        {proofPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
