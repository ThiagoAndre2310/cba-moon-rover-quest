import { useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

import { Wordmark } from "./BrandMark";
import { NAV_ITEMS } from "./content";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-primary-foreground transition-[background-color,backdrop-filter,border-color] duration-500",
          scrolled || open
            ? "border-b border-primary-foreground/10 bg-ink/92 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-18 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
          <a href="#inicio" aria-label="CBA HERC, ir al inicio" onClick={() => setOpen(false)}>
            <Wordmark />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "group relative flex items-baseline gap-2 py-2 text-sm transition-colors duration-300",
                      active === item.id
                        ? "text-primary-foreground"
                        : "text-primary-foreground/65 hover:text-primary-foreground",
                    )}
                  >
                    <span className="font-mono text-[0.625rem] text-glow/70">0{index + 1}</span>
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-glow transition-transform duration-500 ease-out-expo",
                        active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden h-10 items-center rounded-full bg-primary-foreground px-5 text-sm font-medium text-navy transition-colors duration-300 hover:bg-sky sm:inline-flex"
            >
              Súmate
            </a>
            <button
              type="button"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="menu-movil"
              onClick={() => setOpen((value) => !value)}
              className="relative grid size-11 place-items-center rounded-full ring-1 ring-inset ring-primary-foreground/25 lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-5 bg-current transition-transform duration-500 ease-out-expo",
                  open ? "rotate-45" : "-translate-y-1",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-5 bg-current transition-transform duration-500 ease-out-expo",
                  open ? "-rotate-45" : "translate-y-1",
                )}
              />
            </button>
          </div>
        </div>
        <span
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-glow"
        />
      </header>

      <div
        id="menu-movil"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-gradient-deep px-5 pt-28 pb-10 text-primary-foreground transition-[opacity,visibility] duration-500 sm:px-8 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" />
        <nav aria-label="Menú móvil" className="relative">
          <ul>
            {NAV_ITEMS.map((item, index) => (
              <li
                key={item.id}
                className={cn(
                  "border-b border-primary-foreground/12 transition-[opacity,transform] duration-700 ease-out-expo",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                )}
                style={{ transitionDelay: open ? `${80 + index * 60}ms` : "0ms" } as CSSProperties}
              >
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-5 py-5 text-4xl font-light tracking-tight"
                >
                  <span className="font-mono text-xs text-glow">0{index + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#contacto"
          onClick={() => setOpen(false)}
          className="relative mt-auto inline-flex h-14 items-center justify-center rounded-full bg-primary-foreground text-sm font-medium text-navy"
        >
          Súmate al equipo
        </a>
      </div>
    </>
  );
}
