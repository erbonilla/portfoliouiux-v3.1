import { proofPoints } from "@/lib/content";
import styles from "./Mvp.module.css";

export function Mvp() {
  return (
    <section className={styles.mvp} aria-label="Portfolio proof points">
      {proofPoints.map((point) => (
        <p key={point}>{point}</p>
      ))}
    </section>
  );
}
