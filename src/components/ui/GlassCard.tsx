import type { HTMLAttributes } from "react";
import styles from "./GlassCard.module.css";

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={[styles.card, className].filter(Boolean).join(" ")} {...props} />;
}
