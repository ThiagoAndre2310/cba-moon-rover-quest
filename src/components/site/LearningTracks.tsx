import { Search, SlidersHorizontal, ArrowUpRight, Clock3, BookOpen } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

import { EDUCATION_ARTICLES, filterEducationArticles } from "./education-articles";
import { motionEase, prefersReducedMotion, registerMotionPlugins } from "@/lib/motion";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const CATEGORIES = [
  "Todos los temas",
  ...new Set(EDUCATION_ARTICLES.map((article) => article.category)),
];
const DIFFICULTIES = ["Todos los niveles", "Inicial", "Intermedio", "Avanzado"] as const;

export function LearningTracks() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos los temas");
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>("Todos los niveles");
  const gridRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const gridEntrance = useRef<gsap.Context | null>(null);
  const filterTransitionPending = useRef(false);

  const filtered = useMemo(() => {
    return filterEducationArticles(query, category, difficulty);
  }, [query, category, difficulty]);

  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) return;
    let disposed = false;
    let context: gsap.Context | undefined;
    void registerMotionPlugins().then((ready) => {
      if (!ready || disposed || !gridRef.current || prefersReducedMotion()) return;
      const grid = gridRef.current;
      const cards = gsap.utils.toArray<HTMLElement>("[data-article-card]", grid);
      context = gsap.context(() => {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.055,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: grid, start: "top 86%", once: true },
          },
        );
      }, grid);
      gridEntrance.current = context;
    });
    return () => {
      disposed = true;
      context?.revert();
      gridEntrance.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const state = flipState.current;
    flipState.current = null;
    const wasFiltered = filterTransitionPending.current;
    filterTransitionPending.current = false;
    if (prefersReducedMotion()) return;
    if (state) {
      gsap.registerPlugin(Flip);
      const transition = Flip.from(state, {
        duration: 0.46,
        ease: motionEase,
        absolute: true,
        fade: true,
        scale: false,
        nested: true,
      });
      return () => {
        transition.kill();
      };
    }
    if (wasFiltered && gridRef.current) {
      const cards = gsap.utils.toArray<HTMLElement>("[data-article-card]", gridRef.current);
      if (cards.length) {
        const transition = gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.035,
            ease: motionEase,
            clearProps: "transform,opacity,visibility",
          },
        );
        return () => {
          transition.kill();
        };
      }
    }
    return;
  }, [filtered]);

  const captureGrid = () => {
    filterTransitionPending.current = true;
    if (gridRef.current && !prefersReducedMotion()) {
      gridEntrance.current?.revert();
      gridEntrance.current = null;
      registerMotionPlugins();
      gsap.registerPlugin(Flip);
      flipState.current = Flip.getState(
        gsap.utils.toArray<HTMLElement>("[data-article-card]", gridRef.current),
        { props: "opacity,transform" },
      );
    }
  };
  const reset = () => {
    captureGrid();
    setQuery("");
    setCategory("Todos los temas");
    setDifficulty("Todos los niveles");
  };
  const featured = EDUCATION_ARTICLES[1]!;

  return (
    <section
      id="rutas"
      className="education-atmosphere education-article-motion relative isolate overflow-hidden py-24 text-primary-foreground sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="02" className="text-glow">
                Biblioteca de aprendizaje
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 max-w-4xl text-[clamp(2.25rem,5vw,5rem)] leading-[1.02] font-light tracking-[-0.04em]">
                Pregúntate cómo funciona el rover.{" "}
                <span className="font-semibold">Sigue la ciencia.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4">
            <p className="max-w-lg text-base leading-relaxed text-primary-foreground/70">
              Diez artículos relacionan la ingeniería aeroespacial, la robótica, la física y la
              exploración espacial con decisiones reales de ingeniería.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <Link
            to="/educacion/$slug"
            params={{ slug: featured.slug }}
            className="soft-card group mt-14 grid overflow-hidden rounded-tl-[3rem] rounded-br-[3rem] border border-primary-foreground/15 bg-ink/40 md:grid-cols-2 lg:mt-20"
          >
            <div className="relative min-h-64 overflow-hidden md:min-h-[28rem]">
              <img
                src={featured.image}
                alt={featured.alt}
                width={1500}
                height={1000}
                fetchPriority="high"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent md:bg-gradient-to-r" />
              <span className="eyebrow absolute top-5 left-5 rounded-full bg-ink/75 px-4 py-2 text-glow">
                Selección editorial
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="eyebrow text-glow">
                {featured.category} · {featured.difficulty}
              </p>
              <h3 className="mt-5 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                {featured.title}
              </h3>
              <p className="mt-5 max-w-xl leading-relaxed text-primary-foreground/70">
                {featured.dek}
              </p>
              <span className="mt-8 inline-flex items-center gap-3 text-sm font-medium">
                Leer el artículo{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </Reveal>

        <div
          className="mt-16 border-y border-primary-foreground/15 py-6 lg:mt-20"
          aria-label="Filtros de artículos"
        >
          <label className="relative block max-w-2xl">
            <span className="sr-only">Buscar artículos por título o tema</span>
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-primary-foreground/55"
            />
            <input
              value={query}
              onChange={(event) => {
                captureGrid();
                setQuery(event.target.value);
              }}
              type="search"
              placeholder="Buscar ingeniería, rovers y movimiento…"
              className="w-full rounded-full border border-primary-foreground/20 bg-ink/35 py-4 pr-5 pl-12 text-sm text-primary-foreground placeholder:text-primary-foreground/45 focus:border-glow focus:outline-none"
            />
          </label>
          <div className="mt-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Filtrar por categoría">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => {
                    captureGrid();
                    setCategory(item);
                  }}
                  className={`rounded-full px-4 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-glow ${category === item ? "bg-glow text-ink" : "bg-primary-foreground/5 text-primary-foreground/70 hover:bg-primary-foreground/10"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-3 text-xs text-primary-foreground/65">
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              <span>Nivel</span>
              <select
                value={difficulty}
                onChange={(event) => {
                  captureGrid();
                  setDifficulty(event.target.value as (typeof DIFFICULTIES)[number]);
                }}
                className="rounded-full border border-primary-foreground/20 bg-ink px-4 py-2 text-primary-foreground focus-visible:outline-2 focus-visible:outline-glow"
              >
                {DIFFICULTIES.map((level) => (
                  <option key={level}>{level}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 text-sm text-primary-foreground/65">
          <p aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </p>
          {(query || category !== "Todos los temas" || difficulty !== "Todos los niveles") && (
            <button
              type="button"
              onClick={reset}
              className="underline decoration-primary-foreground/40 underline-offset-4 hover:text-primary-foreground"
            >
              Borrar filtros
            </button>
          )}
        </div>
        {filtered.length ? (
          <ul ref={gridRef} className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((article, index) => (
              <li key={article.slug} data-article-card data-flip-id={article.slug}>
                <Link
                  to="/educacion/$slug"
                  params={{ slug: article.slug }}
                  className="soft-card group flex h-full flex-col overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] border border-primary-foreground/15 bg-ink/35 hover:border-glow/55 focus-visible:outline-2 focus-visible:outline-glow"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.alt}
                      width={1500}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/65 to-transparent"
                    />
                    <span className="eyebrow absolute bottom-4 left-4 text-primary-foreground/90">
                      {String(index + 1).padStart(2, "0")} / 10
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="eyebrow text-glow">{article.category}</p>
                    <h3 className="mt-3 text-2xl leading-tight font-semibold tracking-tight">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-primary-foreground/68">
                      {article.dek}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-primary-foreground/60">
                      <span className="inline-flex items-center gap-2">
                        <Clock3 className="size-3.5" />
                        {article.minutes} min
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <BookOpen className="size-3.5" />
                        {article.difficulty}
                      </span>
                      <ArrowUpRight className="size-4 text-glow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal
            variant="fade"
            className="mt-6 rounded-2xl border border-dashed border-primary-foreground/25 px-6 py-16 text-center"
          >
            <p className="text-xl font-medium">Ningún artículo coincide con estos filtros.</p>
            <p className="mt-2 text-sm text-primary-foreground/65">
              Prueba otro término o borra los filtros.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 rounded-full bg-glow px-5 py-2.5 text-sm font-medium text-ink"
            >
              Borrar filtros
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
