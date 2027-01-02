import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Check, Clock3, MapPin } from "lucide-react";
import { Flip } from "gsap/Flip";
import { gsap } from "gsap";

import {
  filterActivityEvents,
  EVENTS,
  formatEventDateRange,
  getActivityStatus,
  localDateKey,
  splitEvents,
  type ActivityEvent,
} from "./data";
import { motionEase, prefersReducedMotion, registerMotionPlugins } from "@/lib/motion";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const CATEGORIES = ["Todas", ...new Set(EVENTS.map((event) => event.category))];
const STATUS_LABELS = {
  upcoming: "Próxima",
  completed: "Realizada",
  "date-to-confirm": "Fecha por confirmar",
} as const;

function EventCard({
  event,
  today,
  featured = false,
}: {
  event: ActivityEvent;
  today: string;
  featured?: boolean;
}) {
  const status = getActivityStatus(event, today);

  return (
    <li
      data-activity-card
      data-flip-id={event.slug}
      className={featured ? "md:col-span-2" : undefined}
    >
      <Link
        to="/actividades/$slug"
        params={{ slug: event.slug }}
        className="soft-card group block h-full overflow-hidden rounded-tl-[2.4rem] rounded-br-[2.4rem] border border-navy/12 bg-white hover:border-azure/45 focus-visible:outline-2 focus-visible:outline-azure focus-visible:outline-offset-4"
      >
        <div
          className={`relative overflow-hidden ${featured ? "aspect-[16/8] sm:aspect-[16/7]" : "aspect-[4/3]"}`}
        >
          <img
            src={event.image}
            alt={event.imageAlt}
            width={event.imageWidth ?? 1500}
            height={event.imageHeight ?? 1000}
            loading={featured ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.045]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent"
          />
          <span className="eyebrow absolute top-4 left-4 rounded-full bg-ink/75 px-3 py-2 text-[0.58rem] text-primary-foreground">
            Imagen referencial
          </span>
          <span
            className={`eyebrow absolute right-4 bottom-4 rounded-full px-3 py-2 text-[0.58rem] ${status === "completed" ? "bg-primary-foreground/90 text-navy" : status === "date-to-confirm" ? "bg-amber-100 text-amber-950" : "bg-glow text-ink"}`}
          >
            {STATUS_LABELS[status]}
          </span>
        </div>

        <div className={`flex h-full flex-col ${featured ? "p-6 sm:p-9 lg:p-11" : "p-5 sm:p-6"}`}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="eyebrow text-azure">{event.category}</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-navy/30" />
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays aria-hidden="true" className="size-3.5" />
              {event.date ? (
                <time dateTime={event.date}>{formatEventDateRange(event.date, event.dateEnd)}</time>
              ) : (
                event.dateNote
              )}
            </span>
          </div>
          <h3
            className={`mt-4 font-semibold leading-tight tracking-tight text-navy ${featured ? "text-3xl sm:text-4xl lg:text-5xl" : "text-xl sm:text-2xl"}`}
          >
            {event.title}
          </h3>
          <p
            className={`mt-3 leading-relaxed text-muted-foreground ${featured ? "max-w-3xl text-base sm:text-lg" : "text-sm"}`}
          >
            {event.summary}
          </p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
            {event.place ? (
              <span className="inline-flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-azure" />
                <span className="truncate">{event.place}</span>
              </span>
            ) : (
              <span />
            )}
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-navy transition-colors group-hover:text-azure">
              Ver detalles{" "}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

function EventGroup({
  title,
  detail,
  events,
  today,
  featuredFirst = false,
}: {
  title: string;
  detail: string;
  events: ActivityEvent[];
  today: string;
  featuredFirst?: boolean;
}) {
  if (!events.length) return null;
  const featured = featuredFirst ? events[0] : undefined;
  const remaining = featured ? events.slice(1) : events;

  return (
    <section className="mt-14 first:mt-0" aria-label={title}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-navy/15 pb-4">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
        </div>
        <span className="eyebrow text-azure">
          {events.length} {events.length === 1 ? "actividad" : "actividades"}
        </span>
      </div>
      <ul className="grid gap-5 md:grid-cols-2">
        {featured ? <EventCard event={featured} today={today} featured /> : null}
        {remaining.map((event) => (
          <EventCard key={event.slug} event={event} today={today} />
        ))}
      </ul>
    </section>
  );
}

export function Agenda() {
  const [category, setCategory] = useState("Todas");
  const today = localDateKey();
  const filtered = useMemo(() => filterActivityEvents(EVENTS, category), [category]);
  const { upcoming, past, unconfirmed } = useMemo(
    () => splitEvents(filtered, today),
    [filtered, today],
  );
  const listRef = useRef<HTMLDivElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const entranceContext = useRef<gsap.Context | null>(null);

  useEffect(() => {
    if (!listRef.current || prefersReducedMotion()) return;
    let disposed = false;
    let context: gsap.Context | undefined;
    void registerMotionPlugins().then((ready) => {
      if (!ready || disposed || !listRef.current || prefersReducedMotion()) return;
      const root = listRef.current;
      const cards = gsap.utils.toArray<HTMLElement>("[data-activity-card]", root);
      context = gsap.context(() => {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.045,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: root, start: "top 86%", once: true },
          },
        );
      }, root);
      entranceContext.current = context;
    });
    return () => {
      disposed = true;
      context?.revert();
      entranceContext.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const state = flipState.current;
    flipState.current = null;
    if (!state || prefersReducedMotion()) return;
    gsap.registerPlugin(Flip);
    const transition = Flip.from(state, {
      duration: 0.48,
      ease: motionEase,
      absolute: true,
      fade: true,
      scale: false,
      nested: true,
    });
    return () => {
      transition.kill();
    };
  }, [filtered]);

  const selectCategory = (nextCategory: string) => {
    if (nextCategory === category) return;
    if (listRef.current && !prefersReducedMotion()) {
      entranceContext.current?.revert();
      entranceContext.current = null;
      gsap.registerPlugin(Flip);
      flipState.current = Flip.getState(
        gsap.utils.toArray<HTMLElement>("[data-activity-card]", listRef.current),
        { props: "opacity,transform" },
      );
    }
    setCategory(nextCategory);
  };

  const clearCategory = () => selectCategory("Todas");

  return (
    <section
      id="agenda"
      className="activities-atmosphere relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 -z-10 hidden h-[70%] w-[30%] bg-gradient-sky lg:block"
      />
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="01" className="text-azure">
                Agenda y encuentros
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-7 max-w-5xl text-[clamp(2.4rem,5.8vw,5.5rem)] leading-[0.98] font-light tracking-[-0.045em] text-navy">
                La ciencia se comparte <span className="font-semibold">en cada encuentro.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4">
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Charlas, experiencias STEM y actividades educativas con fechas y datos de acceso
              publicados solo cuando están confirmados.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 rounded-tl-[2rem] rounded-br-[2rem] border border-navy/10 bg-white/80 p-4 shadow-[0_18px_60px_-52px_var(--navy)] sm:p-6 lg:mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="eyebrow text-muted-foreground">Explorar por formato</p>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "actividad" : "actividades"}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filtrar actividades por categoría">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => selectCategory(item)}
                className={`rounded-full px-4 py-2.5 text-xs font-medium transition-[color,background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-azure ${category === item ? "bg-navy text-primary-foreground shadow-float" : "bg-mist text-navy/75 hover:bg-sky hover:text-navy"}`}
              >
                {category === item ? (
                  <Check aria-hidden="true" className="mr-1.5 inline size-3.5" />
                ) : null}
                {item}
              </button>
            ))}
          </div>
        </div>

        <div ref={listRef} className="mt-12 sm:mt-16">
          {filtered.length ? (
            <>
              <EventGroup
                title="Próximas"
                detail="Ordenadas por fecha confirmada, de la más cercana en adelante."
                events={upcoming}
                today={today}
                featuredFirst
              />
              <EventGroup
                title="Realizadas"
                detail="Encuentros con fecha confirmada que ya ocurrieron."
                events={past}
                today={today}
              />
              <EventGroup
                title="Fecha por confirmar"
                detail="Información visible y editable hasta que el equipo confirme los datos."
                events={unconfirmed}
                today={today}
              />
            </>
          ) : (
            <div className="rounded-tl-[2rem] rounded-br-[2rem] border border-dashed border-navy/20 bg-white px-6 py-14 text-center sm:py-20">
              <CalendarDays aria-hidden="true" className="mx-auto size-7 text-azure" />
              <h3 className="mt-4 text-xl font-semibold text-navy">
                No hay actividades en esta categoría.
              </h3>
              <button
                type="button"
                onClick={clearCategory}
                className="mt-5 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-azure focus-visible:outline-2 focus-visible:outline-azure"
              >
                Ver todas
              </button>
            </div>
          )}
        </div>

        <div className="mt-16 flex items-start gap-3 border-t border-navy/12 pt-5 text-xs leading-relaxed text-muted-foreground">
          <Clock3 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-azure" />
          <p>
            Las fechas y horarios señalados como pendientes deben confirmarse antes de difundir una
            convocatoria. Las imágenes de las tarjetas son referenciales y no corresponden
            necesariamente al evento descrito.
          </p>
        </div>
      </div>
    </section>
  );
}
