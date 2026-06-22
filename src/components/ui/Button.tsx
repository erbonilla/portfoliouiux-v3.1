import type { AnchorHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "muted";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <a
      className={[styles.button, styles[variant], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
