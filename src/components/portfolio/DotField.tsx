import { useEffect, useRef } from "react";

import { hasMouse } from "./motion";

const GAP = 14;
const RADIUS = 140;

/** Fixed canvas behind the page: a dot grid that only shows near the cursor. */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !hasMouse()) return;

    const color = getComputedStyle(canvas).color;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let active = false;
    let frame = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const draw = () => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      if (!active) return;
      ctx.fillStyle = color;
      const startX = Math.ceil((mouseX - RADIUS) / GAP) * GAP;
      const startY = Math.ceil((mouseY - RADIUS) / GAP) * GAP;
      for (let x = startX; x <= mouseX + RADIUS; x += GAP) {
        for (let y = startY; y <= mouseY + RADIUS; y += GAP) {
          const distance = Math.hypot(x - mouseX, y - mouseY);
          if (distance >= RADIUS) continue;
          const t = 1 - distance / RADIUS;
          ctx.globalAlpha = t * t * (3 - 2 * t);
          ctx.fillRect(x, y, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      active = true;
      schedule();
    };
    const leave = () => {
      active = false;
      schedule();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-testid="dot-field"
      className="pointer-events-none fixed inset-0 -z-10 size-full text-dot"
    />
  );
}
