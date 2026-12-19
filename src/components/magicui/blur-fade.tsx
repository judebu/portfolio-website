"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const defaultEase = [0.22, 1, 0.36, 1] as const;

type BlurFadeProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  blur?: string;
  inView?: boolean;
};

export function BlurFade({
  children,
  className,
  duration = 0.34,
  delay = 0,
  yOffset = 8,
  blur = "5px",
  inView = false,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const triggerProps = inView
    ? {
        initial: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
        whileInView: { y: 0, opacity: 1, filter: "blur(0px)" },
        viewport: { once: true, amount: "some" as const },
      }
    : {
        initial: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
        animate: { y: 0, opacity: 1, filter: "blur(0px)" },
      };

  return (
    <motion.div
      {...triggerProps}
      transition={{ duration, delay, ease: defaultEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
