import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap } from "gsap";

import { cn } from "@/lib/utils";
import {
  getScrollTrigger,
  motionEase,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/motion";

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
  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealObserver?.unobserve(entry.target);
        const target = entry.target as HTMLElement;
        const callback = revealCallbacks.get(target);
        revealCallbacks.delete(target);
        callback?.();
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
  );
  revealObserver.observe(el);

  return () => {
    revealObserver?.unobserve(el);
    revealCallbacks.delete(el);
  };
}

/** Shared scroll reveal. It leaves content visible until its trigger actually enters view. */
export function Reveal({ children, className, variant = "up", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.dataset["visible"] = "true";
      return;
    }

    el.dataset["visible"] = "false";
    const target = variant === "clip" ? ((el.firstElementChild as HTMLElement | null) ?? el) : el;
    const offset =
      variant === "left"
        ? { x: -48, y: 0 }
        : variant === "right"
          ? { x: 48, y: 0 }
          : variant === "up"
            ? { x: 0, y: 46 }
            : { x: 0, y: 0 };
    let disposed = false;
    let played = false;
    let context: gsap.Context | undefined;
    let tween: gsap.core.Tween | undefined;
    let trigger: { kill: () => void } | undefined;
    let stopObserving: () => void = () => undefined;

    const play = () => {
      if (disposed || played) return;
      played = true;
      el.dataset["visible"] = "true";
      tween?.restart();
    };

    void registerMotionPlugins().then((ready) => {
      if (disposed) return;

      try {
        context = gsap.context(() => {
          tween = gsap.fromTo(
            target,
            variant === "clip"
              ? { clipPath: "inset(0 0 100% 0)" }
              : { autoAlpha: 0, x: offset.x, y: offset.y },
            {
              ...(variant === "clip"
                ? { clipPath: "inset(0 0 0% 0)", clearProps: "clipPath" }
                : {
                    autoAlpha: 1,
                    x: 0,
                    y: 0,
                    clearProps: "transform,opacity,visibility",
                  }),
              duration: variant === "clip" ? 1.08 : 0.88,
              delay: delay / 1000,
              ease: motionEase,
              paused: true,
              immediateRender: false,
              onComplete: () => {
                el.dataset["visible"] = "true";
              },
            },
          );

          const scrollTrigger = getScrollTrigger();
          if (!ready || !scrollTrigger) {
            stopObserving = observeReveal(el, play);
            return;
          }

          try {
            trigger = scrollTrigger.create({
              trigger: el,
              start: "top 88%",
              once: true,
              onEnter: play,
              onRefresh: (self) => {
                if (self.progress > 0) play();
              },
            });
          } catch {
            stopObserving = observeReveal(el, play);
          }
        }, el);
      } catch {
        // Content has no hidden CSS state; the observer can still provide motion without GSAP context.
        stopObserving = observeReveal(el, play);
      }
    });

    return () => {
      disposed = true;
      stopObserving();
      trigger?.kill();
      tween?.kill();
      context?.revert();
    };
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
