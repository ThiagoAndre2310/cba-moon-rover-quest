import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap } from "gsap";

import { cn } from "@/lib/utils";
import { motionEase, prefersReducedMotion } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "clip" | "fade";
  delay?: number;
};

const revealCallbacks = new WeakMap<HTMLElement, () => void>();
let revealObserver: IntersectionObserver | undefined;

function observeReveal(el: HTMLElement, reveal: () => void) {
  if (!("IntersectionObserver" in window)) {
    reveal();
    return () => undefined;
  }

  revealCallbacks.set(el, reveal);
  revealObserver ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      revealObserver?.unobserve(entry.target);
      const callback = revealCallbacks.get(entry.target as HTMLElement);
      revealCallbacks.delete(entry.target as HTMLElement);
      callback?.();
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revealObserver.observe(el);

  return () => {
    revealObserver?.unobserve(el);
    revealCallbacks.delete(el);
  };
}

/** Shared, one-shot GSAP reveal. Content remains visible when scripts or motion are unavailable. */
export function Reveal({ children, className, variant = "up", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.dataset.visible = "true";
      return;
    }
    el.dataset.visible = "false";

    const clipTarget = variant === "clip" ? el.firstElementChild : null;
    const target = clipTarget ?? el;
    const offset = variant === "left" ? { x: -28, y: 0 } : variant === "right" ? { x: 28, y: 0 } : variant === "up" ? { x: 0, y: 24 } : { x: 0, y: 0 };
    let tween: gsap.core.Tween | undefined;
    const stopObserving = observeReveal(el, () => {
      el.dataset.visible = "true";
      tween = variant === "clip"
        ? gsap.fromTo(target, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.05, delay: delay / 1000, ease: motionEase, clearProps: "clipPath" })
        : gsap.fromTo(target, { autoAlpha: 0, x: offset.x, y: offset.y }, { autoAlpha: 1, x: 0, y: 0, duration: 0.8, delay: delay / 1000, ease: motionEase, clearProps: "transform,opacity,visibility" });
    });
    return () => { stopObserving(); tween?.kill(); };
  }, [delay, variant]);

  return (
    <div
      ref={ref}
      data-variant={variant}
      data-visible="false"
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
