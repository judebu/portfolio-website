"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { ProjectImage } from "@/content/projects";
import { ExternalLink, control, textLink } from "./ui";

export function ProjectCarousel({ images, name, url }: { images: readonly ProjectImage[]; name: string; url: string }) {
  const [index, setIndex] = useState(0);
  const [showImage, setShowImage] = useState(false);
  const lightbox = useRef<HTMLDialogElement>(null);
  const zoomButton = useRef<HTMLButtonElement | null>(null);
  const image = images[index];

  function moveBy(step: number) {
    setIndex((current) => (current + step + images.length) % images.length);
  }

  function handleArrowKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveBy(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <section aria-label={`${name} screenshots`} aria-roledescription="carousel" className="grid min-w-0 gap-2" onKeyDown={handleArrowKeys}>
        <button
          ref={zoomButton}
          type="button"
          aria-label={`Enlarge ${image.alt}`}
          onClick={() => {
            lightbox.current?.showModal();
            setShowImage(true);
          }}
          className="block w-full min-w-0 cursor-zoom-in overflow-hidden rounded-control border border-line bg-surface focus-visible:-outline-offset-4"
        >
          <span className="flex transition-transform duration-[220ms] motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
            {images.map((slide) => (
              <span key={slide.src} className="block h-[clamp(250px,40vw,440px)] w-full min-w-0 shrink-0" aria-hidden="true">
                <Image {...slide} alt="" sizes="(max-width: 800px) 90vw, (max-width: 1290px) 43vw, 550px" className="size-full object-contain" />
              </span>
            ))}
          </span>
        </button>
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
          <button type="button" aria-label="Previous image" onClick={() => moveBy(-1)} className={`${control} grid size-11 place-items-center text-[22px]`}>‹</button>
          <div className="flex flex-wrap justify-center gap-1" aria-label="Choose an image" role="group">
            {images.map((image, slide) => (
              <button
                key={image.src}
                type="button"
                aria-label={`Go to image ${slide + 1}`}
                aria-pressed={slide === index}
                onClick={() => setIndex(slide)}
                className="grid size-11 place-items-center rounded-control border border-transparent transition-colors hover:border-accent after:size-2 after:rounded-full after:border after:border-accent aria-pressed:after:bg-accent motion-reduce:transition-none forced-colors:aria-pressed:after:bg-[Highlight] forced-colors:aria-pressed:after:forced-color-adjust-none"
              />
            ))}
          </div>
          <button type="button" aria-label="Next image" onClick={() => moveBy(1)} className={`${control} grid size-11 place-items-center text-[22px]`}>›</button>
        </div>
        <ExternalLink href={url} className={`${textLink} group w-fit`}>
          View the full project here<span aria-hidden="true" className="ms-1 inline-block text-[10px] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">↗</span>
        </ExternalLink>
        <p role="status" className="sr-only">Image {index + 1} of {images.length}</p>
      </section>

      <dialog
        ref={lightbox}
        aria-label="Image preview"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onClose={() => {
          setShowImage(false);
          zoomButton.current?.focus({ preventScroll: true });
        }}
        className="m-auto max-h-[calc(100dvh-24px)] max-w-[calc(100vw-24px)] gap-2 rounded-control border border-line bg-canvas p-[clamp(12px,2vw,24px)] text-ink shadow-[0_24px_70px_rgb(0_0_0/.55)] open:grid backdrop:bg-black/78 motion-safe:open:animate-reveal"
      >
        <button type="button" aria-label="Close image preview" onClick={() => lightbox.current?.close()} className={`${control} grid size-11 place-items-center justify-self-end text-2xl`}>×</button>
        {showImage && <Image {...image} sizes="95vw" className="h-auto max-h-[76dvh] w-auto max-w-full object-contain" />}
      </dialog>
    </>
  );
}
