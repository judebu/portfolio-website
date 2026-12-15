"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { projectGap } from "./ui";

export function ProjectIndex({ current, older }: { current: ReactNode; older: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function focusProjectFromHash() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!(target instanceof HTMLAnchorElement) || !grid.current?.contains(target)) return;

      const archive = target.closest("details");
      if (archive) archive.open = true;
      target.focus();
    }

    focusProjectFromHash();
    window.addEventListener("hashchange", focusProjectFromHash);
    return () => window.removeEventListener("hashchange", focusProjectFromHash);
  }, []);

  return (
    <div ref={grid}>
      <div className={`grid compact:grid-cols-2 ${projectGap}`}>{current}</div>
      <details className="mt-10 border-y border-line">
        <summary className="min-h-14 py-[15px] font-semibold hover:text-accent">Older Projects</summary>
        <div className={`grid pt-2 pb-6 compact:grid-cols-2 wide:grid-cols-3 ${projectGap}`}>{older}</div>
      </details>
    </div>
  );
}
