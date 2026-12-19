"use client";

import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type InteractiveHoverButtonProps<T extends string> = Omit<LinkProps<T>, "children" | "className"> & {
  children: ReactNode;
  className?: string;
};

export function InteractiveHoverButton<T extends string>({
  children,
  className,
  ...props
}: InteractiveHoverButtonProps<T>) {
  return (
    <Link
      {...props}
      className={cn(
        "group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-control border border-accent bg-accent px-5 text-[13px] font-semibold text-canvas transition-colors duration-200 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        className
      )}
    >
      <span className="inline-flex items-center gap-2 transition-all duration-200 group-hover:translate-x-8 group-hover:opacity-0 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:opacity-100">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-canvas transition-transform duration-200 group-hover:scale-150" />
        <span>{children}</span>
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex -translate-x-6 items-center justify-center gap-1.5 bg-ink text-canvas opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:hidden"
      >
        <span>{children}</span>
        <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
      </span>
    </Link>
  );
}
