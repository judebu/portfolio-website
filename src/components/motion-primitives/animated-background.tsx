"use client";

import { AnimatePresence, motion } from "motion/react";
import React, {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useState,
  type ReactElement,
} from "react";
import { cn } from "@/lib/utils";

type AnimatedBackgroundProps = {
  children: ReactElement<{
    "data-id": string;
    className?: string;
    children?: React.ReactNode;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    onMouseEnter?: (event: React.MouseEvent<HTMLElement>) => void;
    onMouseLeave?: (event: React.MouseEvent<HTMLElement>) => void;
    "data-checked"?: string;
  }>[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (newActiveId: string | null) => void;
  className?: string;
  enableHover?: boolean;
};

export function AnimatedBackground({
  children,
  defaultValue,
  value,
  onValueChange,
  className,
  enableHover = false,
}: AnimatedBackgroundProps) {
  const [internalActiveId, setInternalActiveId] = useState<string | null>(defaultValue ?? null);
  const uniqueId = useId();
  const activeId = value !== undefined ? value : internalActiveId;

  function handleSetActiveId(id: string | null) {
    if (value === undefined) setInternalActiveId(id);
    onValueChange?.(id);
  }

  return (
    <>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child;
        const id = child.props["data-id"];
        const interactionProps = enableHover
          ? {
              onMouseEnter: (event: React.MouseEvent<HTMLElement>) => {
                child.props.onMouseEnter?.(event);
                handleSetActiveId(id);
              },
              onMouseLeave: (event: React.MouseEvent<HTMLElement>) => {
                child.props.onMouseLeave?.(event);
                handleSetActiveId(null);
              },
            }
          : {
              onClick: (event: React.MouseEvent<HTMLElement>) => {
                child.props.onClick?.(event);
                handleSetActiveId(id);
              },
            };

        return cloneElement(
          child,
          {
            key: index,
            className: cn("relative", child.props.className),
            "data-checked": activeId === id ? "true" : "false",
            ...interactionProps,
          },
          <>
            <AnimatePresence initial={false}>
              {activeId === id && (
                <motion.span
                  layoutId={`bg-${uniqueId}`}
                  aria-hidden="true"
                  className={cn("pointer-events-none absolute inset-0", className)}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </AnimatePresence>
            <span className="relative z-10 inline-flex items-center">{child.props.children}</span>
          </>
        );
      })}
    </>
  );
}
