"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
  };
};

export function AnimatedThemeToggler({ className }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = useCallback(async () => {
    const doc = document as ViewTransitionDocument;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || prefersReduced || !buttonRef.current) {
      toggleTheme();
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        toggleTheme();
      });
    });

    await transition.ready;

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 420,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  }, [toggleTheme]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={
        mounted
          ? theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle color theme"
      }
      className={cn(
        "grid size-9 place-items-center rounded-control border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink motion-reduce:transition-none",
        className
      )}
    >
      {mounted && theme === "light" ? (
        <MoonIcon className="size-4 transition-transform duration-200" aria-hidden="true" />
      ) : (
        <SunIcon className="size-4 transition-transform duration-200" aria-hidden="true" />
      )}
    </button>
  );
}
