import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** GSAP with ScrollTrigger registered. Call from effects or event handlers only. */
export function getGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false });
    registered = true;
  }
  return gsap;
}

/** False for visitors who asked their device for reduced motion. */
export function motionAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True only on devices with a real mouse or trackpad, so touch screens skip cursor effects. */
export function hasMouse() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
