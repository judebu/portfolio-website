"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, siteName } from "@/content/site";
import { control, shell } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpenPath(null);
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenPath(null);
      toggle.current?.focus();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <header ref={header} className="relative z-5 border-b border-line">
      <div className={`${shell} relative flex min-h-[72px] items-center justify-between gap-4`}>
        <a className="absolute top-2 left-0 z-10 -translate-y-[160%] bg-accent px-3 py-2 text-canvas focus:translate-y-0" href="#main-content">Skip to content</a>
        <Link
          href="/"
          aria-label={`jh, ${siteName} home`}
          onClick={() => setOpenPath(null)}
          className="inline-flex size-12 shrink-0 items-center justify-start rounded-control text-[30px] leading-none font-extrabold tracking-[-.05em] transition-colors hover:text-accent motion-reduce:transition-none"
        >
          jh
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-label="Toggle navigation"
          aria-controls="site-navigation"
          aria-expanded={open}
          onClick={() => setOpenPath(open ? null : pathname)}
          className={`${control} group grid size-11 place-content-center justify-items-center gap-[5px] nav:hidden`}
        >
          <span className="h-0.5 w-[18px] bg-accent transition-transform group-aria-expanded:translate-y-[7px] group-aria-expanded:rotate-45 motion-reduce:transition-none forced-colors:bg-[ButtonText]" />
          <span className="h-0.5 w-[18px] bg-accent transition-opacity group-aria-expanded:opacity-0 motion-reduce:transition-none forced-colors:bg-[ButtonText]" />
          <span className="h-0.5 w-[18px] bg-accent transition-transform group-aria-expanded:-translate-y-[7px] group-aria-expanded:-rotate-45 motion-reduce:transition-none forced-colors:bg-[ButtonText]" />
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className={`max-nav:absolute max-nav:end-0 max-nav:top-[calc(100%+1px)] max-nav:w-[min(260px,100%)] max-nav:rounded-control max-nav:border max-nav:border-line max-nav:bg-canvas max-nav:p-1.5 max-nav:transition-[opacity,translate,visibility] motion-reduce:transition-none ${open ? "max-nav:visible max-nav:opacity-100" : "max-nav:pointer-events-none max-nav:invisible max-nav:-translate-y-1 max-nav:opacity-0"}`}
        >
          <ul className="grid nav:flex nav:gap-[clamp(16px,3vw,36px)]">
            {navigation.map(({ href, label }) => {
              const current = href === pathname;
              const section = href !== "/" && pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : section ? "location" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`relative flex min-h-11 items-center text-[13px] transition-colors motion-reduce:transition-none max-nav:px-3 ${current || section ? "text-accent after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:bg-current max-nav:after:inset-x-3" : "text-muted hover:text-ink"}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
