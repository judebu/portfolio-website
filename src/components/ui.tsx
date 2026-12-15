import type { ReactNode } from "react";

export const shell = "mx-auto w-[min(var(--container-shell),calc(100%_-_2_*_var(--page-gutter)))]";
export const innerPage = `${shell} py-[clamp(40px,6vw,88px)]`;
export const pageTitle = "text-[clamp(38px,6vw,75px)] leading-[1.1] font-semibold tracking-[-.065em]";
export const sectionTitle = "text-[clamp(25px,3.4vw,44px)] leading-[1.2] font-semibold tracking-[-.05em]";
export const lead = "max-w-[42ch] text-[clamp(15px,1.65vw,19px)] text-muted";

export const control = "rounded-control border border-line bg-surface transition-colors enabled:hover:border-accent focus-visible:border-accent motion-reduce:transition-none";
export const button = "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-control border px-4 text-[13px] font-semibold transition-colors motion-reduce:transition-none";
export const outlineButton = `${button} border-line hover:border-accent focus-visible:border-accent`;
export const primaryButton = `${button} border-accent bg-accent text-canvas [&:hover:not(:disabled)]:border-ink [&:hover:not(:disabled)]:bg-ink disabled:cursor-wait disabled:opacity-65`;
export const textLink = "font-semibold text-[13px] text-accent underline-offset-4 hover:underline";

export const projectTitle = "text-[17px] leading-[1.45] font-semibold tracking-[-.025em]";
export const projectDescription = "max-w-[54ch] text-[14px] text-muted";
export const projectGap = "gap-[clamp(20px,2.5vw,32px)]";

export function ProjectTitle({ name, subtitle }: { name: string; subtitle?: string }) {
  return <>{name}{subtitle && <>{"\u00a0"}<span aria-hidden="true" className="text-accent">·</span> {subtitle}</>}</>;
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul role="list" className="flex flex-wrap gap-x-2 gap-y-1.5">
      {items.map((item) => (
        <li key={item} className="max-w-full rounded-[3px] bg-accent-wash px-2 py-[3px] text-[11px] font-medium text-accent [overflow-wrap:anywhere]">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ArrowUpRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 13 13 3 M5 3h8v8" />
    </svg>
  );
}

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
