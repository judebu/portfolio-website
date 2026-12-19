"use client";

import { CheckIcon, ClipboardIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { toast } from "sonner";
import { profiles } from "@/content/site";
import { cn } from "@/lib/utils";
import { TextMorph } from "./motion-primitives/text-morph";

export async function copyEmailToClipboard(): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(profiles.email);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = profiles.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (!ok) throw new Error("Copy command failed");
    }
    toast.success("Email copied to clipboard", { description: profiles.email });
    return true;
  } catch {
    toast.error("Could not copy email", { description: profiles.email });
    return false;
  }
}

export function CopyEmailButton({
  className,
  label,
  showEmail = false,
  variant = "ghost",
}: {
  className?: string;
  label?: string;
  showEmail?: boolean;
  variant?: "primary" | "outline" | "ghost" | "inline";
}) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    const ok = await copyEmailToClipboard();
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const base =
    variant === "primary"
      ? "inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-ink bg-ink px-5 text-[14px] font-medium text-canvas transition-opacity hover:opacity-90"
      : variant === "outline"
      ? "inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-line bg-surface px-4 text-[14px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-elevated"
      : variant === "inline"
      ? "inline-flex items-center gap-2 text-[14px] font-medium text-ink-secondary transition-colors hover:text-ink"
      : "inline-flex min-h-10 items-center gap-2 rounded-control px-2.5 text-[13px] font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(base, "group", className)}
      aria-label={copied ? "Email copied" : `Copy email address ${profiles.email}`}
    >
      {copied ? (
        <CheckIcon className="size-4 shrink-0 text-success" aria-hidden="true" />
      ) : (
        <ClipboardIcon className="size-4 shrink-0 transition-transform group-hover:-translate-y-px" aria-hidden="true" />
      )}
      <TextMorph>{copied ? "Copied!" : label ?? (showEmail ? profiles.email : "Copy email")}</TextMorph>
    </button>
  );
}
