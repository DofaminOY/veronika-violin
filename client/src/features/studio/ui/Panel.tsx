import { type ReactNode } from "react";

export function Panel({
  children,
  title,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  className?: string;
}) {
  return (
    <section className={"studio-panel " + className}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}
