"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const defaultEase = [0.22, 1, 0.36, 1] as const;

type InViewProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
};

export function InView({
  children,
  className,
  delay = 0,
  y = 14,
  duration = 0.34,
}: InViewProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: defaultEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
