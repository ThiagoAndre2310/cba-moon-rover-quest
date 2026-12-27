/**
 * Content the team supplies. Every list starts empty on purpose: the pages show a
 * "por anunciar" state until real entries are added here. Never fill these with made-up data.
 */

export type TeamAreaId = "mecanica" | "diseno" | "fisica" | "divulgacion";

export const TEAM_AREAS: { id: TeamAreaId; name: string; body: string }[] = [
  {
    id: "mecanica",
    name: "Mecánica y manufactura",
    body: "Estructuras, transmisión y fabricación de cada componente del rover.",
  },
  {
    id: "diseno",
    name: "Diseño y simulación",
    body: "Modelado CAD, análisis de esfuerzos y planos listos para taller.",
  },
  {
    id: "fisica",
    name: "Física y experimentación",
    body: "Ensayos, mediciones y datos para validar lo que el modelo promete.",
  },
  {
    id: "divulgacion",
    name: "Comunicación y divulgación",
    body: "Contenido, alianzas y actividades que acercan el proyecto a la comunidad.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  area: TeamAreaId;
  /** Imported image URL of the member's portrait. */
  photo?: string;
};
export const TEAM_MEMBERS: TeamMember[] = [];

export type Supporter = { name: string; detail?: string; url?: string };
export const MENTORS: Supporter[] = [];
export const PARTNERS: Supporter[] = [];

export type ActivityEvent = {
  title: string;
  /** Day of the activity as YYYY-MM-DD. */
  date: string;
  place?: string;
  summary: string;
};
export const EVENTS: ActivityEvent[] = [];

export type Resource = { title: string; kind: string; description: string; href: string };
export const RESOURCES: Resource[] = [];

/** Splits activities into upcoming (soonest first) and past (latest first); today counts as upcoming. */
export function splitEvents(events: ActivityEvent[], today: string) {
  const byDate = (a: ActivityEvent, b: ActivityEvent) => a.date.localeCompare(b.date);
  return {
    upcoming: events.filter((event) => event.date >= today).sort(byDate),
    past: events
      .filter((event) => event.date < today)
      .sort(byDate)
      .reverse(),
  };
}

const DATE_FORMAT = new Intl.DateTimeFormat("es", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const formatEventDate = (date: string) => DATE_FORMAT.format(new Date(`${date}T00:00:00Z`));
