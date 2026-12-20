"use client";

import {
  Bars2Icon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, siteName } from "@/content/site";
import { openCommandMenu } from "./command-menu";
import { AnimatedThemeToggler } from "./magicui/animated-theme-toggler";
import { EDITORIAL_EASE } from "./motion-primitives";
import { AnimatedBackground } from "./motion-primitives/animated-background";
import { shell } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setOpenPath(null);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenPath(null);
      toggleRef.current?.focus();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md"
    >
      <div className={`${shell} relative flex h-16 items-center justify-between gap-4 nav:grid nav:grid-cols-[1fr_auto_1fr]`}>
        <a
          className="pointer-events-none absolute top-2 left-0 z-10 rounded-control bg-accent px-3 py-2 text-[13px] font-medium text-canvas opacity-0 focus-visible:pointer-events-auto focus-visible:opacity-100"
          href="#main-content"
        >
          Skip to content
        </a>

        {/* Left brand monogram */}
        <Link
          href="/"
          aria-label={`jh, ${siteName} home`}
          onClick={() => setOpenPath(null)}
          className="inline-flex h-10 shrink-0 items-center justify-start justify-self-start rounded-control text-[26px] leading-none font-extrabold tracking-[-.05em] text-ink transition-colors hover:text-accent motion-reduce:transition-none"
        >
          jh<span aria-hidden="true" className="text-accent">.</span>
        </Link>

        {/* Centered desktop navigation with Motion Primitives AnimatedBackground hover pill */}
        <nav aria-label="Main navigation" className="hidden justify-self-center nav:block">
          <ul className="flex items-center gap-0.5">
            <AnimatedBackground
              enableHover
              className="rounded-control bg-surface-elevated/80"
            >
              {navigation.map(({ href, label }) => {
                const current = href === pathname;
                const section = href !== "/" && pathname.startsWith(`${href}/`);
                const active = current || section;
                return (
                  <li key={href} data-id={href}>
                    <Link
                      href={href}
                      aria-current={current ? "page" : section ? "location" : undefined}
                      className={`relative inline-flex h-9 items-center px-3 text-[13.5px] font-medium transition-colors duration-150 motion-reduce:transition-none ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {label}
                      {active && (
                        <motion.span
                          layoutId="header-nav-indicator"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-x-3 -bottom-[14.5px] h-[1.5px] bg-ink"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </AnimatedBackground>
          </ul>
        </nav>

        {/* Right search + Magic UI Animated Theme Toggler */}
        <div className="flex items-center justify-self-end gap-1.5">
          <button
            type="button"
            onClick={openCommandMenu}
            aria-label="Open command menu"
            className="inline-flex h-9 items-center gap-2 rounded-control border border-line bg-surface px-2.5 text-[12.5px] text-muted transition-colors hover:border-line-strong hover:text-ink motion-reduce:transition-none"
          >
            <MagnifyingGlassIcon className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-line bg-surface-elevated px-1.5 py-px font-mono text-[10px] leading-[1.35] text-ink-subtle sm:inline">
              ⌘K
            </kbd>
          </button>

          <AnimatedThemeToggler />

          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            onClick={() => setOpenPath(open ? null : pathname)}
            className="grid size-9 place-items-center rounded-control border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink motion-reduce:transition-none nav:hidden"
          >
            {open ? (
              <XMarkIcon className="size-4" aria-hidden="true" />
            ) : (
              <Bars2Icon className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation dropdown */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-line bg-canvas nav:hidden"
          >
            <ul className={`${shell} grid gap-1 py-3`}>
              {navigation.map(({ href, label }, index) => {
                const current = href === pathname;
                const section = href !== "/" && pathname.startsWith(`${href}/`);
                const active = current || section;
                return (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.18, ease: EDITORIAL_EASE }}
                  >
                    <Link
                      href={href}
                      aria-current={current ? "page" : section ? "location" : undefined}
                      onClick={() => setOpenPath(null)}
                      className={`flex min-h-11 items-center justify-between rounded-control px-3 text-[14.5px] font-medium transition-colors ${
                        active
                          ? "bg-surface-elevated text-ink"
                          : "text-muted hover:bg-surface hover:text-ink"
                      }`}
                    >
                      <span>{label}</span>
                      {active && (
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
