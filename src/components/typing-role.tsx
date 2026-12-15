"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const roles = ["Frontend Developer", "Software Engineer", "UI Designer", "Full Stack Developer"];
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function TypingRole() {
  const reducedMotion = useSyncExternalStore(subscribeToMotion, () => window.matchMedia(motionQuery).matches, () => true);
  const [paused, setPaused] = useState(false);
  const [frame, setFrame] = useState({ role: 0, length: roles[0].length, deleting: false });
  const role = roles[frame.role];

  useEffect(() => {
    if (reducedMotion || paused) return;

    const full = !frame.deleting && frame.length === role.length;
    const delay = full ? 1600 : frame.deleting ? 28 : 55;
    const timer = window.setTimeout(() => {
      if (full) {
        setFrame({ ...frame, deleting: true });
      } else if (frame.deleting && frame.length === 0) {
        setFrame({ role: (frame.role + 1) % roles.length, length: 1, deleting: false });
      } else {
        setFrame({ ...frame, length: frame.length + (frame.deleting ? -1 : 1) });
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [frame, paused, reducedMotion, role]);

  return (
    <span className="relative font-medium text-accent">
      <span className="sr-only">{roles[0]}</span>
      <span aria-hidden="true">{reducedMotion ? roles[0] : role.slice(0, frame.length)}</span>
      {!reducedMotion && (
        <>
          <span aria-hidden="true" className={`ms-0.5 ${paused ? "" : "animate-caret"}`}>|</span>
          <button
            type="button"
            aria-label={paused ? "Play role animation" : "Pause role animation"}
            onClick={() => setPaused(!paused)}
            className="absolute top-1/2 ms-1 inline-grid size-11 -translate-y-1/2 place-items-center rounded-control text-muted hover:text-accent focus-visible:text-accent"
          >
            <span aria-hidden="true" className="text-[11px]">{paused ? "▶" : "Ⅱ"}</span>
          </button>
        </>
      )}
    </span>
  );
}
