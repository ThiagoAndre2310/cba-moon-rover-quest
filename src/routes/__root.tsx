import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useRef } from "react";
import { gsap } from "gsap";
import Lenis from "lenis";

import appCss from "../styles.css?url";
import { SiteFooter } from "../components/site/SiteFooter";
import { SiteHeader } from "../components/site/SiteHeader";
import {
  getScrollTrigger,
  prefersReducedMotion,
  refreshMotion,
  registerMotionPlugins,
} from "../lib/motion";
import { withBaseUrl } from "../lib/base-url";

function MotionRuntime() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let lenis: Lenis | undefined;
    let scrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger | undefined;
    const tick = (time: number) => lenis?.raf(time * 1000);

    const stopLenis = () => {
      if (!lenis) return;
      if (scrollTrigger) lenis.off("scroll", scrollTrigger.update);
      lenis.destroy();
      lenis = undefined;
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
    };

    const syncPreference = () => {
      if (preference.matches && !import.meta.env.DEV) {
        stopLenis();
        return;
      }
      if (!scrollTrigger || lenis) return;
      lenis = new Lenis({ autoRaf: false, anchors: true });
      lenis.on("scroll", scrollTrigger.update);
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(tick);
    };

    void registerMotionPlugins().then((ready) => {
      if (disposed || !ready) return;
      scrollTrigger = getScrollTrigger();
      syncPreference();
      refreshMotion();
    });

    const content = document.getElementById("contenido");
    const resizeObserver =
      content && "ResizeObserver" in window ? new ResizeObserver(() => refreshMotion()) : undefined;
    if (content) resizeObserver?.observe(content);

    const mutationObserver =
      content && "MutationObserver" in window
        ? new MutationObserver(() => refreshMotion())
        : undefined;
    if (content) mutationObserver?.observe(content, { childList: true, subtree: true });

    const refreshForLoadedAsset = (event: Event) => {
      if (event.target instanceof HTMLImageElement || event.target instanceof HTMLVideoElement) {
        refreshMotion();
      }
    };

    document.addEventListener("load", refreshForLoadedAsset, true);
    window.addEventListener("load", refreshMotion, { once: true });
    window.addEventListener("resize", refreshMotion, { passive: true });
    preference.addEventListener("change", syncPreference);

    return () => {
      disposed = true;
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("load", refreshForLoadedAsset, true);
      window.removeEventListener("load", refreshMotion);
      window.removeEventListener("resize", refreshMotion);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      stopLenis();
    };
  }, []);

  return null;
}

function RouteMotion({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content || prefersReducedMotion()) return;
    let disposed = false;
    let refreshFrame = 0;
    let context: gsap.Context | undefined;
    void registerMotionPlugins().then((ready) => {
      if (disposed) return;
      const scrollTrigger = ready ? getScrollTrigger() : undefined;
      context = gsap.context(() => {
        gsap.fromTo(
          content,
          { autoAlpha: 0.42, y: 38, scale: 0.976 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.88,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity,visibility",
          },
        );

        if (scrollTrigger) {
          content
            .querySelectorAll<HTMLElement>("section:not([data-motion-static])")
            .forEach((section, index) => {
              if (index === 0) return;
              gsap.fromTo(
                section,
                { autoAlpha: 0.34, y: 66, scale: 0.968 },
                {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  duration: 1.08,
                  ease: "power3.out",
                  immediateRender: false,
                  clearProps: "transform,opacity,visibility",
                  scrollTrigger: { trigger: section, start: "top 86%", once: true },
                },
              );

              const headings = Array.from(section.querySelectorAll<HTMLElement>("h2, h3")).filter(
                (heading) => heading.closest("section") === section && !heading.closest(".reveal"),
              );
              if (headings.length) {
                gsap.fromTo(
                  headings,
                  { autoAlpha: 0, y: 40 },
                  {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.88,
                    stagger: 0.16,
                    ease: "power3.out",
                    immediateRender: false,
                    clearProps: "transform,opacity,visibility",
                    scrollTrigger: { trigger: section, start: "top 78%", once: true },
                  },
                );
              }

              const cards = Array.from(
                section.querySelectorAll<HTMLElement>(".soft-card, [data-motion-card]"),
              ).filter((card) => card.closest("section") === section && !card.closest(".reveal"));
              const firstCard = cards[0];
              if (firstCard) {
                gsap.fromTo(
                  cards,
                  { autoAlpha: 0, y: 44, scale: 0.94 },
                  {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.84,
                    stagger: 0.14,
                    ease: "power3.out",
                    immediateRender: false,
                    clearProps: "transform,opacity,visibility",
                    scrollTrigger: { trigger: firstCard, start: "top 88%", once: true },
                  },
                );
              }
            });

          content.querySelectorAll<HTMLElement>("figure, [data-story-image]").forEach((image) => {
            if (image.closest(".reveal")) return;
            gsap.fromTo(
              image,
              { clipPath: "inset(12% 10% 12% 10%)", scale: 1.055 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration: 1.24,
                ease: "power3.out",
                immediateRender: false,
                clearProps: "clipPath,transform",
                scrollTrigger: { trigger: image, start: "top 88%", once: true },
              },
            );
          });
        }
      }, content);
      refreshFrame = window.requestAnimationFrame(() => refreshMotion());
    });
    return () => {
      disposed = true;
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      context?.revert();
    };
  }, [pathname]);

  return (
    <div ref={contentRef} className="route-motion">
      {children}
    </div>
  );
}

function NotFoundComponent() {
  return (
    <div className="relative isolate flex min-h-svh items-center justify-center bg-gradient-deep px-5 py-32 text-primary-foreground">
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10" />
      <div className="max-w-md text-center">
        <p className="eyebrow text-glow">Error 404</p>
        <h1 className="mt-6 text-5xl font-light tracking-tight">
          Fuera de <span className="font-semibold">trayectoria.</span>
        </h1>
        <p className="mt-5 leading-relaxed text-primary-foreground/70">
          La página que buscas no existe o cambió de lugar.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary-foreground px-7 text-sm font-medium text-navy transition-colors hover:bg-sky"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no cargó
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo falló de nuestro lado. Puedes reintentar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a
            href={withBaseUrl("/")}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CBA HERC" },
      {
        name: "description",
        content: "Equipo estudiantil de ingeniería, exploración espacial y educación STEM.",
      },
      { name: "author", content: "CBA HERC" },
      { property: "og:title", content: "CBA HERC" },
      {
        property: "og:description",
        content: "Equipo estudiantil de ingeniería, exploración espacial y educación STEM.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#102A56" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: withBaseUrl("/favicon.svg"), type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Poppins:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-motion-preview={import.meta.env.DEV ? "true" : undefined}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-background focus:px-5 focus:py-3 focus:text-sm focus:text-navy"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <MotionRuntime />
      <main id="contenido">
        <RouteMotion>
          <Outlet />
        </RouteMotion>
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
