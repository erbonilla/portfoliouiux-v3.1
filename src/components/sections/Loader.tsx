"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import styles from "./Loader.module.css";

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.classList.add("is-loading");
    const timeout = window.setTimeout(
      () => {
        setDone(true);
        document.body.classList.remove("is-loading");
      },
      prefersReducedMotion() ? 80 : 900,
    );

    return () => {
      window.clearTimeout(timeout);
      document.body.classList.remove("is-loading");
    };
  }, []);

  return (
    <div className={done ? styles.done : styles.loader} aria-hidden="true">
      <span className={styles.mark}>EDGAR BONILLA G.</span>
      <span className={styles.rule} />
    </div>
  );
}
