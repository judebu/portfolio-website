"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EDITORIAL_EASE } from "./motion-primitives";
import { AnimatedGroup } from "./motion-primitives/animated-group";
import { projectGap } from "./ui";

export function ProjectIndex({ current, older }: { current: ReactNode; older: ReactNode }) {
  const [open, setOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function focusProjectFromHash() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!(target instanceof HTMLAnchorElement) || !grid.current?.contains(target)) return;
      if (target.closest("[data-archive-panel]")) setOpen(true);
      window.setTimeout(() => target.focus(), 60);
    }

    focusProjectFromHash();
    window.addEventListener("hashchange", focusProjectFromHash);
    return () => window.removeEventListener("hashchange", focusProjectFromHash);
  }, []);

  return (
    <div ref={grid}>
      <AnimatedGroup immediate stagger={0.08} className="border-b border-line">
        {current}
      </AnimatedGroup>

      <div className="mt-10 border-y border-line">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="older-projects-panel"
          onClick={() => setOpen((prev) => !prev)}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-[15px] text-left font-semibold transition-colors hover:text-accent"
        >
          <span>Older Projects</span>
          <ChevronDownIcon
            className={`size-4 text-muted transition-transform duration-200 ${open ? "rotate-180 text-accent" : ""}`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="older-projects-panel"
              data-archive-panel
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <AnimatedGroup immediate stagger={0.05} className={`grid pt-2 pb-6 compact:grid-cols-2 wide:grid-cols-3 ${projectGap}`}>
                {older}
              </AnimatedGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
