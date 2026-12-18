"use client";

import { useEffect, useRef, useState } from "react";
import { shell } from "./ui";

export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = canvasRef.current;
    const parent = element?.parentElement;
    const drawingContext = element?.getContext("2d");
    if (!element || !parent || !drawingContext) return;

    const canvas = element;
    const section = parent;
    const context = drawingContext;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, targetStrength: 0 };
    let width = 0;
    let height = 0;
    let visible = true;
    let frame: number | null = null;
    let previousTime = 0;
    let threadColor: CanvasGradient;

    function draw() {
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);
      const phase = elapsed.current * 0.35;
      const columns = Math.max(28, Math.min(144, Math.ceil(width / 13)));
      const rows = Math.max(20, Math.min(34, Math.ceil(height / 14)));
      const interactionRadius = Math.min(145, width * 0.28);

      const interacting = pointer.strength > 0.01;
      if (interacting) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, interactionRadius * 0.8);
        glow.addColorStop(0, `rgba(117, 160, 255, ${0.12 * pointer.strength})`);
        glow.addColorStop(1, "rgba(117, 160, 255, 0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      context.strokeStyle = threadColor;
      context.lineWidth = 0.65;

      // The dots form an undulating mesh with narrow bands of traveling light.
      for (let row = 0; row < rows; row++) {
        const v = row / (rows - 1);
        const edgeFade = Math.sin(Math.PI * v) ** 0.65;
        const thread = row % 3 === 0 ? new Path2D() : null;
        context.fillStyle = row % 5 === 0 ? "#c3d4ff" : "#9ab4f5";

        for (let column = 0; column < columns; column++) {
          const u = column / (columns - 1);
          const center = 0.51 + 0.19 * Math.sin(u * 6.2 - 1.2 + phase);
          const spread = 0.72 + 0.2 * Math.sin(u * 4.7 + phase * 0.6);
          let x = width * (u * 1.06 - 0.03) + 19 * Math.sin(v * 5 + u * 6 + phase);
          let y = height * (center + (v - 0.5) * spread + 0.11 * Math.sin(u * 8.2 + v * 5.5 + phase * 0.8));

          let influence = 0;
          if (interacting) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distance = Math.hypot(dx, dy);
            influence = pointer.strength * Math.exp(-((distance / interactionRadius) ** 2) * 2);
            x += (dx / (distance + 1)) * 30 * influence;
            y += (dy / (distance + 1)) * 30 * influence + Math.sin(distance * 0.055 - phase * 5) * 8 * influence;
          }

          const pulse = Math.max(0, Math.sin(u * 13 - phase * 2 + row * 0.6)) ** 6;
          const brightness = (0.18 + 0.42 * pulse) * (0.32 + 0.68 * u ** 1.2) * edgeFade;
          const size = 0.75 + pulse * 0.65 + influence * 0.8;

          context.globalAlpha = Math.min(0.95, brightness + influence * 0.48);
          context.beginPath();
          context.arc(x, y, size, 0, Math.PI * 2);
          context.fill();

          if (column === 0) thread?.moveTo(x, y);
          else thread?.lineTo(x, y);
        }

        if (thread) {
          context.globalAlpha = edgeFade;
          context.stroke(thread);
        }
      }

      context.globalAlpha = 1;
    }

    function tick(time: number) {
      frame = null;
      const delta = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      elapsed.current += delta / 1000;

      const smoothing = 1 - Math.exp(-delta / 85);
      pointer.x += (pointer.targetX - pointer.x) * smoothing;
      pointer.y += (pointer.targetY - pointer.y) * smoothing;
      pointer.strength += (pointer.targetStrength - pointer.strength) * smoothing;

      draw();
      syncPlayback();
    }

    function syncPlayback() {
      const shouldAnimate = !paused && !motion.matches && visible && !document.hidden;
      if (shouldAnimate) {
        if (frame === null) frame = window.requestAnimationFrame(tick);
        return;
      }

      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      previousTime = 0;
      if (paused || motion.matches) {
        pointer.strength = 0;
        pointer.targetStrength = 0;
        draw();
      }
    }

    function resize() {
      width = section.clientWidth;
      height = section.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      threadColor = context.createLinearGradient(0, 0, width, 0);
      threadColor.addColorStop(0, "rgba(154, 180, 245, 0.025)");
      threadColor.addColorStop(0.55, "rgba(154, 180, 245, 0.12)");
      threadColor.addColorStop(1, "rgba(154, 180, 245, 0.24)");
      draw();
      syncPlayback();
    }

    function movePointer(event: PointerEvent) {
      if (paused || motion.matches) return;
      const bounds = section.getBoundingClientRect();
      pointer.targetX = event.clientX - bounds.left;
      pointer.targetY = event.clientY - bounds.top;
      if (pointer.strength < 0.01) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.targetStrength = 1;
      if (event.pointerType === "touch" && event.type === "pointerdown") pointer.strength = 0.8;
    }

    function leavePointer() {
      pointer.targetStrength = 0;
    }

    function releasePointer(event: PointerEvent) {
      if (event.pointerType !== "mouse") leavePointer();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    intersectionObserver.observe(section);
    section.addEventListener("pointermove", movePointer);
    section.addEventListener("pointerdown", movePointer);
    section.addEventListener("pointerleave", leavePointer);
    section.addEventListener("pointerup", releasePointer);
    section.addEventListener("pointercancel", leavePointer);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    resize();

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      section.removeEventListener("pointermove", movePointer);
      section.removeEventListener("pointerdown", movePointer);
      section.removeEventListener("pointerleave", leavePointer);
      section.removeEventListener("pointerup", releasePointer);
      section.removeEventListener("pointercancel", leavePointer);
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [paused]);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="hero-field pointer-events-none absolute inset-0 -z-10 size-full" />
      <div className={`${shell} pointer-events-none absolute inset-x-0 bottom-1 flex justify-end motion-reduce:hidden`}>
        <button
          type="button"
          aria-label={paused ? "Play background animation" : "Pause background animation"}
          title={paused ? "Play background animation" : "Pause background animation"}
          onClick={() => setPaused(!paused)}
          className="pointer-events-auto grid size-11 place-items-center rounded-control border border-transparent text-muted/65 transition-colors hover:border-line hover:bg-surface hover:text-accent focus-visible:text-accent"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2.5 13 8 4 13.5Z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
          </svg>
        </button>
      </div>
    </>
  );
}
