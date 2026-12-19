"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BlurFade } from "./magicui/blur-fade";
import { EDITORIAL_EASE } from "./motion-primitives";
import { TextMorph } from "./motion-primitives/text-morph";

type ExperienceEntry = {
  title: string;
  organization: string;
  start: { date: string; label: string };
  end: { date: string; label: string };
  highlights: readonly string[];
  technologies: readonly string[];
};

const timelineRow =
  "grid gap-[clamp(16px,4vw,56px)] border-t border-line py-6 nav:grid-cols-[minmax(190px,1fr)_minmax(0,2fr)]";
const timelineTitle = "text-[19px] leading-[1.35] font-semibold tracking-[-.025em]";
const timelineSubtitle = "mt-1 text-[14px] font-medium text-accent";
const timelineDate = "mt-2 text-[13px] text-muted tabular-nums";
const timelineDescription = "max-w-[68ch] text-[15px] text-muted";

export function ExperienceTimeline({ items }: { items: readonly ExperienceEntry[] }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(items.map((item) => [item.organization, true]))
  );

  function toggle(org: string) {
    setExpanded((prev) => ({ ...prev, [org]: !prev[org] }));
  }

  return (
    <ol role="list" className="border-b border-line">
      {items.map(({ title, organization, start, end, highlights, technologies }, index) => {
        const isOpen = Boolean(expanded[organization]);
        return (
          <li key={organization}>
            <BlurFade delay={index * 0.06} inView className={timelineRow}>
              <div>
                <h2 className={timelineTitle}>{title}</h2>
                <p className={timelineSubtitle}>{organization}</p>
                <p className={timelineDate}>
                  <time dateTime={start.date}>{start.label}</time> –{" "}
                  <time dateTime={end.date}>{end.label}</time>
                </p>
              </div>
              <div className="min-w-0">
                <div className="mb-2 flex items-center justify-end">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`exp-highlights-${index}`}
                    onClick={() => toggle(organization)}
                    className="inline-flex items-center gap-1 rounded-control px-2 py-1 text-[12px] font-medium text-muted transition-colors hover:bg-surface-elevated hover:text-ink"
                  >
                    <TextMorph>{isOpen ? "Hide details" : "Show details"}</TextMorph>
                    <ChevronDownIcon
                      className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`exp-highlights-${index}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <ul
                        className={`${timelineDescription} list-disc space-y-2 ps-[18px] marker:text-accent`}
                      >
                        {highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <ul
                  role="list"
                  className="mt-3.5 font-mono text-[11px] leading-[1.65] text-ink-subtle"
                >
                  {technologies.map((tech, techIdx) => (
                    <li key={tech} className="inline">
                      {tech}
                      {techIdx < technologies.length - 1 && (
                        <>
                          {"\u00a0"}
                          <span aria-hidden="true" className="px-1 text-line-strong">
                            ·
                          </span>{" "}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
          </li>
        );
      })}
    </ol>
  );
}
