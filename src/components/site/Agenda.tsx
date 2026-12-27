import { mailto } from "./content";
import { EVENTS, formatEventDate, splitEvents, type ActivityEvent } from "./data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const CORNERS = [
  "top-0 left-0 border-t border-l",
  "top-0 right-0 border-t border-r",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
];

function EventList({ events, muted = false }: { events: ActivityEvent[]; muted?: boolean }) {
  return (
    <ul className="border-b border-navy/15">
      {events.map((event, index) => (
        <li key={`${event.date}-${event.title}`}>
          <Reveal delay={index * 70}>
            <div className="grid gap-3 border-t border-navy/15 py-8 sm:grid-cols-12 sm:gap-6">
              <p className="font-mono text-xs text-azure sm:col-span-4">
                <time dateTime={event.date}>{formatEventDate(event.date)}</time>
                {event.place ? <span className="mt-1 block text-muted-foreground">{event.place}</span> : null}
              </p>
              <div className="sm:col-span-8">
                <h3
                  className={
                    "text-2xl font-medium tracking-tight " +
                    (muted ? "text-navy/70" : "text-navy")
                  }
                >
                  {event.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {event.summary}
                </p>
                {event.link ? (
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noreferrer"
                    className="link-sweep mt-4 inline-block pb-1 text-sm font-medium text-deep"
                  >
                    Más información →
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Agenda() {
  const today = new Date().toISOString().slice(0, 10);
  const { upcoming, past } = splitEvents(EVENTS, today);

  return (
    <section id="agenda" className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 hidden h-[70%] w-[30%] bg-gradient-sky lg:block"
      />
      <div className="relative mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="01" className="text-azure">
              Agenda
            </SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.06] font-light tracking-[-0.03em] text-navy">
              Próximas <span className="font-semibold">actividades.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Pruebas de terreno, jornadas de taller y encuentros de divulgación abiertos a la
              comunidad.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {upcoming.length > 0 ? (
            <EventList events={upcoming} />
          ) : (
            <Reveal>
              <div className="relative bg-background px-7 py-12 shadow-float sm:px-12 sm:py-16">
                {CORNERS.map((corner) => (
                  <span
                    key={corner}
                    aria-hidden="true"
                    className={`absolute size-5 border-azure ${corner}`}
                  />
                ))}
                <p className="eyebrow text-azure">Calendario en preparación</p>
                <p className="mt-5 text-2xl leading-snug font-light tracking-tight text-navy sm:text-3xl">
                  Todavía no hay fechas publicadas.{" "}
                  <span className="font-medium">Aparecerán aquí cuando el equipo las confirme.</span>
                </p>
                <a
                  href={mailto("Quiero recibir el calendario de actividades")}
                  className="link-sweep mt-8 inline-block pb-1 text-sm font-medium text-deep"
                >
                  Pedir que me avisen →
                </a>
              </div>
            </Reveal>
          )}

          {past.length > 0 && (
            <div className="mt-20">
              <p className="eyebrow mb-6 text-muted-foreground">Actividades realizadas</p>
              <EventList events={past} muted />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
