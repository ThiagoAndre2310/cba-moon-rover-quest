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
  /** What the person does in the team, e.g. "Líder de área" or "Piloto". */
  role: string;
  area: TeamAreaId;
  /** Imported image URL of the member's portrait (square works best); initials show without it. */
  photo?: string;
};
/**
 * Shown on /equipo grouped by area, in this order.
 * Entry shape: { name: "Nombre Apellido", role: "Rol en el equipo", area: "mecanica" }
 */
export const TEAM_MEMBERS: TeamMember[] = [];

export type Supporter = {
  name: string;
  /** One line under the name: a mentor's specialty or institution, a partner's contribution. */
  detail?: string;
  /** Full https:// address; the name becomes a link. */
  url?: string;
  /** Imported image URL of a logo or portrait. Never a NASA logo (see project memory). */
  logo?: string;
};
/** Shown on /equipo. Entry shape: { name: "Nombre Apellido", detail: "Especialidad · Institución" } */
export const MENTORS: Supporter[] = [];
/** Shown on /equipo. Entry shape: { name: "Institución", detail: "Qué aporta", url: "https://…" } */
export const PARTNERS: Supporter[] = [];

export type ActivityEvent = {
  title: string;
  /** Day of the activity as YYYY-MM-DD. */
  date: string;
  place?: string;
  summary: string;
  /** Full https:// address with more information or registration. */
  link?: string;
};
/**
 * Shown on /actividades in any order: days from today on appear as upcoming, earlier ones move
 * to "Actividades realizadas" by themselves.
 * Entry shape: { title: "Nombre", date: "2027-03-14", place: "Lugar", summary: "Qué se hará" }
 */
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

type TeamContent = {
  members: TeamMember[];
  mentors: Supporter[];
  partners: Supporter[];
  events: ActivityEvent[];
};

const isRealDay = (date: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;

/** Lists what is wrong with team-supplied entries; an empty result means they are safe to publish. */
export function contentProblems({ members, mentors, partners, events }: TeamContent): string[] {
  const problems: string[] = [];
  const blank = (value: string) => value.trim() === "";
  const checkAddress = (owner: string, address: string | undefined) => {
    if (address !== undefined && !address.startsWith("https://")) {
      problems.push(`${owner}: la dirección debe empezar con https://`);
    }
  };
  const checkRepeated = (list: string, names: string[]) => {
    const seen = new Set<string>();
    for (const name of names) {
      const key = name.trim().toLowerCase();
      if (seen.has(key)) problems.push(`${list}: "${name}" está repetido`);
      seen.add(key);
    }
  };

  for (const member of members) {
    if (blank(member.name)) problems.push("Integrantes: hay una entrada sin nombre");
    if (blank(member.role)) problems.push(`Integrantes: "${member.name}" no tiene rol`);
    if (!TEAM_AREAS.some((area) => area.id === member.area)) {
      problems.push(`Integrantes: "${member.name}" tiene un área desconocida`);
    }
  }
  checkRepeated(
    "Integrantes",
    members.map((member) => member.name),
  );

  for (const [list, people] of [
    ["Mentores", mentors],
    ["Aliados", partners],
  ] as const) {
    for (const person of people) {
      if (blank(person.name)) problems.push(`${list}: hay una entrada sin nombre`);
      checkAddress(`${list}: "${person.name}"`, person.url);
    }
    checkRepeated(
      list,
      people.map((person) => person.name),
    );
  }

  for (const event of events) {
    if (blank(event.title)) problems.push("Actividades: hay una entrada sin título");
    if (blank(event.summary)) problems.push(`Actividades: "${event.title}" no tiene descripción`);
    if (!isRealDay(event.date)) {
      problems.push(`Actividades: "${event.title}" necesita una fecha válida AAAA-MM-DD`);
    }
    checkAddress(`Actividades: "${event.title}"`, event.link);
  }

  return problems;
}
