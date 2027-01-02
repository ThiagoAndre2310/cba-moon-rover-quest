import { gsap } from "gsap";

type ScrollTriggerApi = typeof import("gsap/ScrollTrigger").ScrollTrigger;

let scrollTriggerApi: ScrollTriggerApi | undefined;
let pluginsLoading: Promise<boolean> | undefined;
let refreshFrame: number | undefined;

export const motionEase = "power3.out";

/** One shared registration promise prevents route components racing to register the plugin. */
export function registerMotionPlugins(): Promise<boolean> {
  if (scrollTriggerApi) return Promise.resolve(true);
  if (pluginsLoading) return pluginsLoading;

  pluginsLoading = import("gsap/ScrollTrigger")
    .then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerApi = ScrollTrigger;
      return true;
    })
    .catch(() => {
      pluginsLoading = undefined;
      return false;
    });

  return pluginsLoading;
}

export function getScrollTrigger() {
  return scrollTriggerApi;
}

/** Coalesces route, image, and dynamic-content changes into one layout refresh per frame. */
export function refreshMotion() {
  if (typeof window === "undefined" || !scrollTriggerApi || refreshFrame !== undefined) return;

  refreshFrame = window.requestAnimationFrame(() => {
    refreshFrame = undefined;
    scrollTriggerApi?.refresh();
  });
}

export function prefersReducedMotion() {
  // Local design review must remain visible even when the workstation has
  // reduced motion enabled. Production keeps the operating-system preference.
  if (import.meta.env.DEV) return false;
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
