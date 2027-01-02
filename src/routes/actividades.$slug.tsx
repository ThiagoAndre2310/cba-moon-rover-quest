import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import {
  EVENTS,
  formatEventDateRange,
  getActivityStatus,
  localDateKey,
  type ActivityEvent,
} from "@/components/site/data";
import { AmbientVideo } from "@/components/site/AmbientVideo";
import { HERC_VIDEO_START_SECONDS, LIBRARY_VIDEOS } from "@/components/site/video-library";
import { PageHero } from "@/components/site/PageHero";
import { SectionLabel } from "@/components/site/SectionLabel";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/actividades/$slug")({
  beforeLoad: ({ params }) => {
    if (!EVENTS.some((event) => event.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const event = EVENTS.find((item) => item.slug === params.slug);
    return {
      meta: [
        { title: `${event?.title ?? "Actividad"} · CBA HERC` },
        {
          name: "description",
          content: event?.summary ?? "Actividad educativa del proyecto CBA HERC.",
        },
      ],
    };
  },
  component: ActivityDetailPage,
});

function ActivityDetailPage() {
  const { slug } = Route.useParams();
  const event = EVENTS.find((item) => item.slug === slug)!;
  const today = localDateKey();
  const status = getActivityStatus(event, today);
  const eventIndex = EVENTS.findIndex((item) => item.slug === slug);
  const previous = EVENTS[(eventIndex - 1 + EVENTS.length) % EVENTS.length]!;
  const next = EVENTS[(eventIndex + 1) % EVENTS.length]!;
  const related = EVENTS.filter(
    (item) => item.slug !== event.slug && item.category === event.category,
  ).slice(0, 2);
  const registrationType = event.slug.startsWith("talks-colegio-")
    ? "charlas-colegio"
    : event.slug.startsWith("talks-cine-")
      ? "charlas-cine"
      : event.slug.startsWith("cientifico-")
        ? "cientifico-por-un-dia"
        : event.slug.startsWith("feria-stem-")
          ? "feria-stem"
          : null;
  const contextualVideoFile = (() => {
    if (event.slug === "cientifico-por-un-dia-2027") return "262188_medium.mp4";
    if (event.slug === "feria-stem-2027") return "228-135860602_medium.mp4";
    const title = event.title.toLocaleLowerCase("es");
    if (title.includes("bio") || title.includes("química") || title.includes("bacteria"))
      return "262188_medium.mp4";
    if (title.includes("matemática") || title.includes("matemáticas"))
      return "2619-865412755_medium.mp4";
    if (title.includes("tecnología")) return "herc-2024";
    if (title.includes("cohete") || title.includes("stem world")) return "228-135860602_medium.mp4";
    if (title.includes("física")) return "256756_medium.mp4";
    if (title.includes("espacial") || title.includes("exploración")) return "308739.mp4";
    return "2619-865412755_medium.mp4";
  })();
  const contextualVideo = contextualVideoFile
    ? LIBRARY_VIDEOS.find((video) => video.file === contextualVideoFile)
    : undefined;

  return (
    <>
      <PageHero
        index="04"
        label={event.category}
        lines={[<span className="font-semibold">{event.title}</span>]}
        intro={event.summary}
        image={event.image}
        imageAlt={event.imageAlt}
        imageWidth={event.imageWidth ?? 1500}
        imageHeight={event.imageHeight ?? 1000}
        caption="Imagen referencial · no es una fotografía del evento"
      >
        <Link
          to="/actividades"
          className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-medium text-primary-foreground ring-1 ring-inset ring-primary-foreground/45 transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-glow"
        >
          <ArrowLeft aria-hidden="true" className="size-4" /> Volver a Actividades
        </Link>
      </PageHero>

      <div className="bg-background text-foreground">
        <section
          id="detalles"
          className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12 lg:py-24"
        >
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel index="01" className="text-azure">
                Información de actividad
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <Metadata icon={CalendarDays} label="Fecha">
                  {event.date ? (
                    <time dateTime={event.date}>
                      {formatEventDateRange(event.date, event.dateEnd)}
                    </time>
                  ) : (
                    (event.dateNote ?? "Fecha por confirmar")
                  )}
                </Metadata>
                {event.time ? (
                  <Metadata icon={Clock3} label="Horario">
                    {event.time}
                  </Metadata>
                ) : null}
                {event.place ? (
                  <Metadata icon={MapPin} label="Lugar">
                    {event.place}
                  </Metadata>
                ) : null}
                <Metadata icon={Check} label="Estado">
                  {status === "upcoming"
                    ? "Próxima"
                    : status === "completed"
                      ? "Realizada"
                      : "Fecha por confirmar"}
                </Metadata>
              </div>
            </Reveal>
            {event.access ? (
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{event.access}</p>
            ) : null}
            {event.registration ? (
              <p className="mt-3 rounded-xl border border-azure/20 bg-sky/60 p-4 text-sm leading-relaxed text-navy">
                {event.registration}
              </p>
            ) : null}
            {registrationType ? (
              <Link
                to="/inscripciones/$tipo"
                params={{ tipo: registrationType }}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-azure focus-visible:outline-2 focus-visible:outline-azure focus-visible:outline-offset-4"
              >
                {registrationType === "charlas-colegio"
                  ? "Solicitar una charla"
                  : "Consultar inscripción"}
              </Link>
            ) : null}
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-azure">{event.category}</p>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-navy">
                Sobre la actividad
              </h2>
              <p className="mt-6 text-lg leading-[1.8] text-muted-foreground">
                {event.description}
              </p>
            </Reveal>

            {event.highlights.length ? (
              <Reveal delay={100}>
                <div className="mt-10 border-t border-navy/15 pt-7">
                  <h3 className="text-xl font-semibold tracking-tight text-navy">Qué incluye</h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {event.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 rounded-xl bg-mist p-4 text-sm leading-relaxed text-navy/80"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-azure"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : null}

            {contextualVideo ? (
              <Reveal delay={120}>
                <div className="mt-10 border-t border-navy/15 pt-7">
                  <div className="mt-4 max-w-2xl">
                    <AmbientVideo
                      video={contextualVideo}
                      startAtSeconds={
                        contextualVideo.file === "herc-2024" ? HERC_VIDEO_START_SECONDS : 0
                      }
                      className="aspect-video rounded-tl-[2rem] rounded-br-[2rem] shadow-float"
                    />
                  </div>
                </div>
              </Reveal>
            ) : null}

            {event.timeNote || event.verificationNote ? (
              <Reveal variant="fade" delay={160}>
                <aside
                  className="mt-8 rounded-tl-2xl rounded-br-2xl border border-amber-300/65 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950"
                  aria-label="Información por confirmar"
                >
                  <p className="eyebrow text-amber-800">Dato por confirmar</p>
                  {event.timeNote ? <p className="mt-3">{event.timeNote}</p> : null}
                  {event.verificationNote ? <p className="mt-3">{event.verificationNote}</p> : null}
                </aside>
              </Reveal>
            ) : null}
          </div>
        </section>

        {related.length ? (
          <section className="bg-mist py-16 sm:py-20">
            <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
              <Reveal>
                <SectionLabel index="02" className="text-azure">
                  Más de este formato
                </SectionLabel>
              </Reveal>
              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {related.map((item) => (
                  <RelatedActivity key={item.slug} event={item} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <nav aria-label="Navegación entre actividades" className="border-y border-navy/12">
          <div className="mx-auto grid max-w-[90rem] gap-px px-5 sm:grid-cols-2 sm:px-8 lg:px-12">
            <Link
              to="/actividades/$slug"
              params={{ slug: previous.slug }}
              className="group flex items-center gap-4 py-7 transition-colors hover:text-azure"
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-5 shrink-0 transition-transform group-hover:-translate-x-1"
              />
              <span>
                <span className="eyebrow block text-muted-foreground">Actividad anterior</span>
                <span className="mt-1 block font-medium text-navy">{previous.title}</span>
              </span>
            </Link>
            <Link
              to="/actividades/$slug"
              params={{ slug: next.slug }}
              className="group flex items-center justify-end gap-4 py-7 text-right transition-colors hover:text-azure"
            >
              <span>
                <span className="eyebrow block text-muted-foreground">Siguiente actividad</span>
                <span className="mt-1 block font-medium text-navy">{next.title}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}

function Metadata({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-tl-2xl rounded-br-2xl border border-navy/12 bg-white p-4">
      <p className="eyebrow flex items-center gap-2 text-azure">
        <Icon aria-hidden="true" className="size-3.5" />
        {label}
      </p>
      <p className="mt-2 text-sm leading-relaxed font-medium text-navy">{children}</p>
    </div>
  );
}

function RelatedActivity({ event }: { event: ActivityEvent }) {
  return (
    <Reveal>
      <Link
        to="/actividades/$slug"
        params={{ slug: event.slug }}
        className="group flex items-center gap-4 rounded-tl-2xl rounded-br-2xl border border-navy/12 bg-white p-4 transition-colors hover:border-azure/45 focus-visible:outline-2 focus-visible:outline-azure"
      >
        <img
          src={event.image}
          alt={event.imageAlt}
          width={event.imageWidth ?? 1500}
          height={event.imageHeight ?? 1000}
          loading="lazy"
          className="size-20 shrink-0 rounded-tl-xl rounded-br-xl object-cover sm:size-24"
        />
        <span className="min-w-0">
          <span className="eyebrow block text-azure">{event.category}</span>
          <span className="mt-2 block text-base font-semibold leading-tight text-navy">
            {event.title}
          </span>
        </span>
        <ArrowRight
          aria-hidden="true"
          className="ml-auto size-4 shrink-0 text-azure transition-transform group-hover:translate-x-1"
        />
      </Link>
    </Reveal>
  );
}
