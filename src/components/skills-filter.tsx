"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { skillCategories } from "@/content/experience";
import { EDITORIAL_EASE } from "./motion-primitives";
import { AnimatedBackground } from "./motion-primitives/animated-background";

const filters = [{ id: "all", label: "All" }, ...skillCategories];

export function SkillsFilter() {
  const [filter, setFilter] = useState("all");
  const categories = filter === "all" ? skillCategories : skillCategories.filter(({ id }) => id === filter);
  const count = categories.reduce((total, category) => total + category.skills.length, 0);

  return (
    <>
      <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        <AnimatedBackground
          value={filter}
          onValueChange={(id) => { if (id) setFilter(id); }}
          className="rounded-control border border-accent bg-accent-wash"
        >
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              data-id={id}
              aria-pressed={filter === id}
              aria-controls="skills-content"
              className="min-h-11 rounded-control border border-line px-3 text-[13px] font-medium text-muted transition-colors hover:border-accent/60 hover:text-ink aria-pressed:border-transparent aria-pressed:text-accent motion-reduce:transition-none"
            >
              {label}
            </button>
          ))}
        </AnimatedBackground>
      </div>
      <p role="status" className="sr-only">Showing {count} skills</p>
      <div id="skills-content" className="space-y-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {categories.map(({ id, label, skills }) => (
            <motion.section
              key={id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              aria-labelledby={`skills-${id}`}
            >
              <h3 id={`skills-${id}`} className="mb-2 leading-[1.4] text-accent">{label}</h3>
              <ul role="list" className="grid grid-cols-[repeat(auto-fit,minmax(min(175px,100%),1fr))] gap-x-4 gap-y-2 border-t border-line py-2.5">
                {skills.map(({ name, icon, lightIcon, iconSize = 19 }) => (
                  <li key={name} className="group flex min-h-11 items-center gap-2 text-[13px] transition-colors hover:text-ink [overflow-wrap:anywhere]">
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-control border border-line transition-colors group-hover:border-accent/50">
                      <Image src={`/images/skills/${icon}.svg`} alt="" width={iconSize} height={iconSize} className={`object-contain transition-transform duration-150 group-hover:scale-105${lightIcon ? " brightness-0 dark:invert" : ""}${name === "OpenAI API" ? " invert dark:invert-0" : ""}`} />
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
