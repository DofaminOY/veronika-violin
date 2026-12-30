import styles from "./PageTitle.module.css";
import { type ReactNode } from "react";

export function PageTitle({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children?: ReactNode;
}) {
  return (
    <div className={styles["studio-title"]}>
      <div>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      {children}
    </div>
  );
}
