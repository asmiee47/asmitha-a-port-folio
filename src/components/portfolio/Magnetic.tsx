import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { getGsap, hasMouse, motionAllowed } from "./motion";

const PULL = 0.25;
const MAX_SHIFT = 8;

/** Makes its child drift a few pixels towards the cursor while hovered. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed() || !hasMouse()) return;
    const gsap = getGsap();
    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
    const clamp = gsap.utils.clamp(-MAX_SHIFT, MAX_SHIFT);

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2 - Number(gsap.getProperty(el, "x"));
      const centerY = rect.top + rect.height / 2 - Number(gsap.getProperty(el, "y"));
      xTo(clamp((event.clientX - centerX) * PULL));
      yTo(clamp((event.clientY - centerY) * PULL));
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.set(el, { clearProps: "transform" });
    };
  }, []);

  return (
    <span ref={ref} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </span>
  );
}
