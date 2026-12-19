"use client";

import {
  ArrowTopRightOnSquareIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  ClipboardIcon,
  CommandLineIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  FolderIcon,
  HomeIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/outline";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { projects } from "@/content/projects";
import { profiles } from "@/content/site";
import { copyEmailToClipboard } from "./copy-email-button";
import { EDITORIAL_EASE } from "./motion-primitives";
import { useTheme } from "./theme-provider";

export const COMMAND_MENU_OPEN_EVENT = "portfolio:open-command-menu";

export function openCommandMenu() {
  window.dispatchEvent(new CustomEvent(COMMAND_MENU_OPEN_EVENT));
}

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function handleOpenEvent() {
      setOpen(true);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(COMMAND_MENU_OPEN_EVENT, handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(COMMAND_MENU_OPEN_EVENT, handleOpenEvent);
    };
  }, []);

  function run(action: () => void) {
    setOpen(false);
    action();
  }

  function navigate(href: Route) {
    run(() => router.push(href));
  }

  function openExternal(url: string) {
    run(() => window.open(url, "_blank", "noopener,noreferrer"));
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[min(16vh,140px)]"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-[560px] overflow-hidden rounded-panel border border-line-strong bg-surface shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
          >
            <Command label="Command palette" loop>
              <div className="flex items-center gap-3 border-b border-line px-4">
                <CommandLineIcon className="size-4 shrink-0 text-ink-subtle" aria-hidden="true" />
                <Command.Input
                  autoFocus
                  placeholder="Jump to a page, project, or action..."
                  className="h-12 w-full bg-transparent text-[14px] text-ink placeholder:text-ink-subtle focus:outline-none"
                />
                <kbd className="cmdk-shortcut shrink-0 rounded border border-line bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[min(56vh,400px)] overflow-y-auto p-2">
                <Command.Empty>No matching commands found.</Command.Empty>

                <Command.Group heading="Navigation">
                  <Command.Item onSelect={() => navigate("/")}>
                    <span className="flex items-center gap-2.5">
                      <HomeIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      Home
                    </span>
                    <kbd className="cmdk-shortcut rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                      /
                    </kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => navigate("/projects")}>
                    <span className="flex items-center gap-2.5">
                      <FolderIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      Projects
                    </span>
                    <kbd className="cmdk-shortcut rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                      /projects
                    </kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => navigate("/experience")}>
                    <span className="flex items-center gap-2.5">
                      <BriefcaseIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      Experience
                    </span>
                    <kbd className="cmdk-shortcut rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                      /experience
                    </kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => navigate("/experience")}>
                    <span className="flex items-center gap-2.5">
                      <DocumentTextIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      Resume &amp; Education
                    </span>
                    <ArrowUpRightIcon className="size-3.5 text-ink-subtle" aria-hidden="true" />
                  </Command.Item>
                  <Command.Item onSelect={() => navigate("/contact")}>
                    <span className="flex items-center gap-2.5">
                      <EnvelopeIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      Contact
                    </span>
                    <kbd className="cmdk-shortcut rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                      /contact
                    </kbd>
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="my-1.5 h-px bg-line" />

                <Command.Group heading="Projects">
                  {projects.map((project, idx) => {
                    const label = project.subtitle ?? project.detailSubtitle ?? "";
                    const indexLabel = String(idx + 1).padStart(2, "0");
                    return (
                      <Command.Item
                        key={project.slug}
                        value={`project ${project.name} ${label} ${project.tags.join(" ")}`}
                        onSelect={() => navigate(`/projects/${project.slug}` as Route)}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-5 font-mono text-[11px] text-ink-subtle">
                            {indexLabel}
                          </span>
                          <span>{project.name}</span>
                          {label && (
                            <span className="hidden text-[12px] text-ink-subtle sm:inline">
                              {label}
                            </span>
                          )}
                        </span>
                        <ArrowUpRightIcon className="size-3.5 text-ink-subtle" aria-hidden="true" />
                      </Command.Item>
                    );
                  })}
                </Command.Group>

                <Command.Separator className="my-1.5 h-px bg-line" />

                <Command.Group heading="Actions">
                  <Command.Item onSelect={() => run(() => void copyEmailToClipboard())}>
                    <span className="flex items-center gap-2.5">
                      <ClipboardIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      Copy email address
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle">{profiles.email}</span>
                  </Command.Item>
                  <Command.Item onSelect={() => run(toggleTheme)}>
                    <span className="flex items-center gap-2.5">
                      {theme === "dark" ? (
                        <SunIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      ) : (
                        <MoonIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      )}
                      Switch to {theme === "dark" ? "light" : "dark"} mode
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle">Theme</span>
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="my-1.5 h-px bg-line" />

                <Command.Group heading="Links">
                  <Command.Item onSelect={() => openExternal(profiles.gitHub)}>
                    <span className="flex items-center gap-2.5">
                      <ArrowTopRightOnSquareIcon
                        className="size-4 text-ink-secondary"
                        aria-hidden="true"
                      />
                      GitHub
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle">@judebu</span>
                  </Command.Item>
                  <Command.Item onSelect={() => openExternal(profiles.linkedIn)}>
                    <span className="flex items-center gap-2.5">
                      <ArrowTopRightOnSquareIcon
                        className="size-4 text-ink-secondary"
                        aria-hidden="true"
                      />
                      LinkedIn
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle">/in/judehosmer</span>
                  </Command.Item>
                  <Command.Item onSelect={() => openExternal(`mailto:${profiles.email}`)}>
                    <span className="flex items-center gap-2.5">
                      <EnvelopeIcon className="size-4 text-ink-secondary" aria-hidden="true" />
                      Send email directly
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle">mailto:</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between border-t border-line bg-surface-elevated/50 px-4 py-2 font-mono text-[11px] text-ink-subtle">
                <div className="flex items-center gap-3">
                  <span>↑↓ navigate</span>
                  <span>↵ select</span>
                </div>
                <span>⌘K / Ctrl+K</span>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
