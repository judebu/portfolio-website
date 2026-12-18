"use client";

import Image from "next/image";
import { useState } from "react";
import { skillCategories } from "@/content/experience";

const filters = [{ id: "all", label: "All" }, ...skillCategories];

export function SkillsFilter() {
  const [filter, setFilter] = useState("all");
  const categories = filter === "all" ? skillCategories : skillCategories.filter(({ id }) => id === filter);
  const count = categories.reduce((total, category) => total + category.skills.length, 0);

  return (
    <>
      <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            aria-controls="skills-content"
            onClick={() => setFilter(id)}
            className="min-h-11 rounded-control border border-line px-3 text-[13px] font-medium text-muted transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-wash aria-pressed:text-accent motion-reduce:transition-none"
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">Showing {count} skills</p>
      <div id="skills-content" className="space-y-6">
        {categories.map(({ id, label, skills }) => (
          <section key={id} aria-labelledby={`skills-${id}`}>
            <h3 id={`skills-${id}`} className="mb-2 leading-[1.4] text-accent">{label}</h3>
            <ul role="list" className="grid grid-cols-[repeat(auto-fit,minmax(min(175px,100%),1fr))] gap-x-4 gap-y-2 border-t border-line py-2.5">
              {skills.map(({ name, icon, mark }) => (
                <li key={name} className="flex min-h-11 items-center gap-2 text-[13px] [overflow-wrap:anywhere]">
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-control border border-line text-[10px] font-semibold text-accent">
                    {icon ? <Image src={`/images/skills/${icon}.svg`} alt="" width={19} height={19} className={icon === "nextjs" ? "invert" : undefined} /> : mark}
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
