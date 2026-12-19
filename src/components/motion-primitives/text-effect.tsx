"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import React, { useMemo } from "react";
import { cn } from "@/lib/utils";

const defaultEase = [0.22, 1, 0.36, 1] as const;

type PresetType = "fade-in-blur" | "slide" | "fade";

type TextEffectProps = {
  children: string;
  per?: "word" | "char" | "line";
  as?: "p" | "h1" | "h2" | "h3" | "span";
  preset?: PresetType;
  delay?: number;
  speedReveal?: number;
  className?: string;
  id?: string;
};

const itemVariantsMap: Record<PresetType, Variants> = {
  "fade-in-blur": {
    hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  slide: {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

export function TextEffect({
  children,
  per = "word",
  as = "p",
  preset = "fade-in-blur",
  delay = 0,
  speedReveal = 1,
  className,
  id,
}: TextEffectProps) {
  const prefersReduced = useReducedMotion();

  const segments = useMemo(() => {
    if (per === "line") return children.split("\n");
    if (per === "word") return children.split(/(\s+)/);
    return children.split("");
  }, [children, per]);

  const stagger = (per === "char" ? 0.02 : per === "word" ? 0.045 : 0.08) / speedReveal;
  const duration = 0.32;
  const itemVariants = itemVariantsMap[preset];
  const MotionTag = motion[as];

  if (prefersReduced) {
    const StaticTag = as;
    return (
      <StaticTag id={id} className={className}>
        {children}
      </StaticTag>
    );
  }

  return (
    <MotionTag
      id={id}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={cn(className)}
      aria-label={children}
    >
      {segments.map((segment, index) => {
        if (/^\s+$/.test(segment)) {
          return (
            <span key={`ws-${index}`} aria-hidden="true">
              {segment}
            </span>
          );
        }
        return (
          <motion.span
            key={`${segment}-${index}`}
            aria-hidden="true"
            variants={itemVariants}
            transition={{ duration, ease: defaultEase }}
            className={per === "line" ? "block" : "inline-block whitespace-pre"}
          >
            {segment}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}
