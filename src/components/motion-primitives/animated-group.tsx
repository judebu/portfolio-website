"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import React, { Children, type ReactNode } from "react";

const defaultEase = [0.22, 1, 0.36, 1] as const;

type AnimatedGroupProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  y?: number;
  immediate?: boolean;
};

export function AnimatedGroup({
  children,
  className,
  stagger = 0.06,
  delay = 0,
  y = 12,
  immediate = false,
}: AnimatedGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const container: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: defaultEase },
    },
  };

  const triggerProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: "some" as const } };

  return (
    <motion.div variants={container} {...triggerProps} className={className}>
      {Children.map(children, (child, index) => (
        <motion.div key={index} variants={item} className="min-w-0">
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
