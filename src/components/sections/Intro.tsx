import { profile } from "@/lib/content";
import styles from "./Intro.module.css";

export function Intro() {
  return (
    <section className={styles.intro} data-speed="0.92" aria-label="Portfolio introduction">
      <p>{profile.intro}</p>
    </section>
  );
}
