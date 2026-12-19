"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useMemo } from "react";
import { cn } from "@/lib/utils";

type TextMorphProps = {
  children: string;
  className?: string;
};

export function TextMorph({ children, className }: TextMorphProps) {
  const uniqueId = useId();
  const prefersReduced = useReducedMotion();

  const characters = useMemo(() => {
    const counts: Record<string, number> = {};
    return children.split("").map((char) => {
      const key = char.toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
      return {
        id: `${uniqueId}-${key}${counts[key]}`,
        label: char === " " ? "\u00A0" : char,
      };
    });
  }, [children, uniqueId]);

  if (prefersReduced) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span className={cn("inline-flex", className)} aria-label={children}>
      <AnimatePresence mode="popLayout" initial={false}>
        {characters.map((char) => (
          <motion.span
            key={char.id}
            layoutId={char.id}
            aria-hidden="true"
            className="inline-block"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ type: "spring", stiffness: 460, damping: 32, mass: 0.4 }}
          >
            {char.label}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}
