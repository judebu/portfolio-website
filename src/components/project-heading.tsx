"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ProjectHeading({ children, className }: { children: ReactNode; className: string }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  return <h1 ref={heading} id="project-title" tabIndex={-1} className={className}>{children}</h1>;
}
