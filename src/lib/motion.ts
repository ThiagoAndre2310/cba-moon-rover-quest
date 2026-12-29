import { gsap } from "gsap";

let pluginsReady = false;
let pluginsLoading: Promise<boolean> | null = null;

export const motionEase = "power3.out";

export function registerMotionPlugins() {
  if (pluginsReady) return Promise.resolve(true);
  if (!pluginsLoading) {
    pluginsLoading = import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);
      pluginsReady = true;
      return true;
    }).catch(() => {
      // Core motion remains usable if a lazy plugin chunk cannot be fetched.
      pluginsLoading = null;
      return false;
    });
  }
  return pluginsLoading;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
