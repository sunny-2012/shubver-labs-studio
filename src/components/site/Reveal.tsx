import * as React from "react";
import { useReveal } from "@/hooks/use-reveal";

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
  as?: "div" | "section" | "article";
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Comp = Tag as React.ElementType;
  return (
    <Comp
      ref={ref}
      className={`reveal ${delay ? `reveal-delay-${delay}` : ""} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Comp>
  );
}
