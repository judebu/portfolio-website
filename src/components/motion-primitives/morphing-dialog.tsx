"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const defaultEase = [0.22, 1, 0.36, 1] as const;

export function MorphingImageDialog({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  caption?: string;
}) {
  const [open, setOpen] = useState(false);
  const layoutId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function close() {
    setOpen(false);
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 20);
  }

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        layoutId={`dialog-frame-${layoutId}`}
        onClick={() => setOpen(true)}
        aria-label={`Expand ${alt}`}
        transition={{ duration: 0.28, ease: defaultEase }}
        className={cn(
          "group block w-full cursor-zoom-in overflow-hidden rounded-control border border-line bg-surface transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="h-auto max-h-[560px] w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
        />
      </motion.button>

      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`dialog-frame-${layoutId}`}
              transition={{ duration: 0.3, ease: defaultEase }}
              className="relative z-10 flex max-h-[90dvh] w-full max-w-[1160px] flex-col overflow-hidden rounded-panel border border-line-strong bg-surface p-3 shadow-[0_28px_80px_rgba(0,0,0,0.55)] sm:p-4"
            >
              <div className="mb-2.5 flex items-center justify-between gap-4 px-1">
                <p className="truncate text-[13px] text-muted">{caption ?? alt}</p>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close expanded preview"
                  className="grid size-8 shrink-0 place-items-center rounded-control border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  <XMarkIcon className="size-4" aria-hidden="true" />
                </button>
              </div>
              <div className="overflow-auto rounded-control bg-canvas">
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes="95vw"
                  className="mx-auto h-auto max-h-[78dvh] w-auto max-w-full object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
