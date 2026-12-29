import { useEffect, useRef } from "react";
import { gsap } from "gsap";

import { prefersReducedMotion, registerMotionPlugins } from "@/lib/motion";

/**
 * Scrubbed GSAP parallax on medium and larger viewports; absent for reduced motion.
 */
export function useParallax<T extends HTMLElement>(speed = 0.12) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    const frame = el?.parentElement;
    if (!el || !frame || prefersReducedMotion()) return;
    let disposed = false;
    let media: ReturnType<typeof gsap.matchMedia> | undefined;
    void registerMotionPlugins().then((ready) => {
      if (!ready || disposed || prefersReducedMotion()) return;
      media = gsap.matchMedia();
      media.add("(min-width: 768px)", () => {
        gsap.to(el, {
          y: () => Math.round(window.innerHeight * speed * 1.35),
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true },
        });
      });
    });
    return () => { disposed = true; media?.revert(); };
  }, [speed]);

  return ref;
}
