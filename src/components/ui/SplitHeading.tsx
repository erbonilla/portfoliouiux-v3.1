import styles from "./SplitHeading.module.css";

type SplitHeadingProps = {
  as?: "h2" | "h3";
  children: React.ReactNode;
  id?: string;
};

export function SplitHeading({ as: Component = "h2", children, id }: SplitHeadingProps) {
  return (
    <Component className={styles.heading} id={id}>
      {children}
    </Component>
  );
}
