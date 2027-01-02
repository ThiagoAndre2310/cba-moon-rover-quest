import outreachImage from "@/assets/outreach-stem.jpg";
import { withBaseUrl } from "@/lib/base-url";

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
  /** Publish only a responsibility explicitly stated by the member. */
  role?: string;
  /** Work area only when the member has confirmed it. */
  area?: TeamAreaId;
  bio?: string;
  interests?: string[];
  photo?: string;
};
/**
 * Shown on /equipo grouped by area, in this order.
 * Entry shape: { name: "Nombre Apellido", role: "Rol en el equipo", area: "mecanica" }
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Aitor Quinteros Cuéllar",
    role: "Marketing · STEM",
    bio: "Deportista y divulgador científico interesado en natación, investigación y nuevos descubrimientos. Entrena niveles precompetitivos en Club Samix, ha participado en ferias socioambientales y desarrolla contenido. En CBA HERC participa en Marketing y áreas STEM.",
    interests: ["Divulgación científica", "Marketing", "Natación"],
  },
  {
    name: "Alan Gabriel Audivert Serrudo",
    bio: "La curiosidad por el espacio y las ciencias lo acercó a las olimpiadas de matemática. Ha participado en competencias regionales e internacionales y obtuvo medallas de bronce en la Rioplatense y la Cono Sur, según su biografía. Se suma a HERC como un nuevo reto para aprender ingeniería en equipo.",
    interests: ["Matemática", "Astronomía", "Ingeniería aeroespacial"],
  },
  {
    name: "Camila Mishelle Apaza Chiri",
    bio: "Apasionada desde pequeña por la ciencia, la tecnología y la ingeniería. Ha participado en formación de robótica y áreas STEM, además de olimpiadas matemáticas, experiencias que alimentan su curiosidad y deseo de seguir aprendiendo.",
    interests: ["Robótica", "STEM", "Matemática"],
  },
  {
    name: "Jenny Victoria Pinto Saavedra",
    bio: "Interesada en ciencia, liderazgo y expresión. Participó en olimpiadas regionales de Química, Física y Matemática; también en Modelos de Naciones Unidas y concursos de poesía y ortografía. Su biografía registra responsabilidades de liderazgo estudiantil.",
    interests: ["Química", "Física", "Liderazgo"],
  },
  {
    name: "Isaac Fernández Hurtado",
    role: "Marketing · Mecánica",
    bio: "Interesado en física, biología y en comprender cómo funciona la vida. Ha dado una charla escolar y disfruta comunicar ideas. En el proyecto participa en Marketing y Mecánica, áreas en las que quiere seguir aprendiendo y colaborando.",
    interests: ["Física", "Biología", "Comunicación"],
  },
  {
    name: "Lucas Rodrigo Butron Garcia",
    role: "Marketing · Web · Gestión de proyectos",
    bio: "Le interesan la computación, electrónica, robótica, programación y desarrollo web. En el equipo participa en Marketing, programación web y gestión de proyectos; colabora en guiones, videos, frontend y backend, además de presupuestos de transporte y alimentación.",
    interests: ["Frontend y backend", "Robótica", "Gestión"],
  },
  {
    name: "Ricardo Polo Raful",
    bio: "Interesado en física, ingeniería, robótica y desarrollo de proyectos. Ha participado en competencias científicas, STEM, olimpiadas y torneos, y forma parte del equipo High School de NASA HERC 2026–27, según su biografía.",
    interests: ["Física", "Robótica", "Ingeniería"],
  },
  {
    name: "Elias Lionel Campero Volpe",
    bio: "Apasionado por el cielo y la física, con interés en aprender y adaptarse. Su biografía destaca el segundo lugar en una olimpiada de física experimental organizada por UPSA y su aspiración de estudiar ingeniería aeroespacial.",
    interests: ["Física", "Astronomía", "Ingeniería aeroespacial"],
  },
  {
    name: "Sergio Adrián Vargas Montaño",
    bio: "Participa en NASA HERC y disfruta la música, el ajedrez y la equitación. Toca piano y violín; también le interesan la ingeniería armamentística y nuclear como posibles campos de estudio.",
    interests: ["Música", "Ajedrez", "Ingeniería"],
  },
  {
    name: "Samira Milett Cuellar Romero",
    bio: "Sociable y participativa, disfruta las actividades extracurriculares, el inglés, la tecnología y el deporte. Le gusta aportar ideas, participar en actividades escolares y trabajar en equipo; ha competido en gimnasia y fútbol.",
    interests: ["Tecnología", "Deporte", "Trabajo en equipo"],
  },
  {
    name: "Joao Santa Veizaga",
    bio: "Prefiere matemática y los lenguajes de la física y la química. Disfruta el ajedrez y las simulaciones científicas, y decidió dedicar parte de ese tiempo al proyecto HERC.",
    interests: ["Matemática", "Física", "Simulaciones"],
  },
  {
    name: "Kristen Avril Montenegro Guzman",
    bio: "Ha participado en talleres de liderazgo, biología, robótica y SolidWorks. También realiza voluntariado financiero y tutorías de física, química y matemática; disfruta aprender ciencia y tecnología, tocar piano y jugar tenis.",
    interests: ["Robótica", "SolidWorks", "Ciencias"],
  },
  {
    name: "Camilo Iver Núñez Arroyo",
    bio: "Diseña mecanismos y pilota robots; su biografía recoge reconocimientos en FIRST Bolivia y FIRST Global Challenge. Cofundó Aerospace Science Academy Bolivia, donde participa en actividades gratuitas de cohetería y educación aeroespacial.",
    interests: ["Robótica", "Diseño mecánico", "Divulgación"],
  },
  {
    name: "Victoria Cabaleiro Verduguez",
    bio: "Interesada en ciencias exactas, tecnología, idiomas, debate y liderazgo. Participó en olimpiadas de matemática y física, Modelos de Naciones Unidas y debate preuniversitario; también ha liderado iniciativas de voluntariado juvenil.",
    interests: ["Matemática", "Física", "Debate"],
  },
  {
    name: "Damaris Miranda Jimenez",
    bio: "Ha participado en talleres de programación y robótica, y obtuvo dos segundos lugares consecutivos en la feria científica de su colegio. También dirige proyectos de apoyo comunitario y escribe para organizar ideas y comunicar proyectos.",
    interests: ["Programación", "Robótica", "Comunicación"],
  },
  {
    name: "Nicolás Derek Cronembold Rojas",
    bio: "Interesado en ingeniería y tecnología, y en desarrollar proyectos. Su biografía destaca una beca para estudios universitarios y su motivación por retribuir a su comunidad a través de iniciativas juveniles.",
    interests: ["Ingeniería", "Tecnología", "Servicio comunitario"],
  },
  {
    name: "Adrian Walter Quisbert Bernal",
    bio: "Disfruta tocar guitarra, jugar ajedrez y voleibol, escuchar música y construir con LEGO. Su perfil combina intereses creativos, deportivos y de construcción.",
    interests: ["Construcción", "Ajedrez", "Música"],
  },
  {
    name: "Einar Rojas Daza",
    bio: "Tiene experiencia en robótica e informática, oratoria, actuación y producciones audiovisuales. Ha participado en olimpiadas de robótica, discursos escolares y proyectos de video.",
    interests: ["Robótica", "Informática", "Audiovisual"],
  },
  {
    name: "Valentina Castro Costa",
    bio: "Deportista de voleibol e interesada en aprendizaje, idiomas y matemáticas. Le atraen el razonamiento lógico, los patrones y la neurociencia, y valora la disciplina, la curiosidad y el aprendizaje continuo.",
    interests: ["Matemática", "Voleibol", "Neurociencia"],
  },
  {
    name: "Bruno Leandro Landivar Coro",
    bio: "Interesado en tecnología, robótica y ajedrez. Ha estudiado robótica desde LEGO Boost hasta Arduino, sus componentes y programación, y participa por primera vez en el CBA School NASA Team.",
    interests: ["Arduino", "Robótica", "Programación"],
  },
  {
    name: "Camila Cabrera Arze",
    bio: "Combina deporte, disciplina académica y servicio. Compite en karate y participa en voluntariado con EducationUSA; su biografía destaca interés por las matemáticas, el liderazgo y el intercambio cultural.",
    interests: ["Matemática", "Karate", "Voluntariado"],
  },
  {
    name: "Anelí Yazmine Claros Vasquez",
    bio: "Interesada en tecnología, arte y física. Ha participado en clubes de robótica y programación, ferias científicas y proyectos interdisciplinarios; también estudia violín y artes visuales.",
    interests: ["Robótica", "Programación", "Física"],
  },
  {
    name: "Wara Cabrera Tarquino",
    bio: "Apasionada por ciencia, investigación y biotecnología. Su biografía registra reconocimientos en el Concurso Internacional de Pósteres Estadísticos, participación en olimpiadas y proyectos científicos, y voluntariado comunitario.",
    interests: ["Ciencia", "Biotecnología", "Matemática"],
  },
  {
    name: "Mateo Soliz Avendaño",
    bio: "Interesado en ciencia, tecnología y mecatrónica. Ha participado en robótica, robosumo y robofútbol, diseñando robots y modelando e imprimiendo piezas 3D; las experiencias también le han enseñado sobre preparación y trabajo en equipo.",
    interests: ["Mecatrónica", "Robótica", "Modelado 3D"],
  },
  {
    name: "Maya Cabrera Tarquino",
    bio: "Interesada en biotecnología, ingeniería y ciencias aplicadas, con participación en proyectos de innovación y concursos científicos. También ha participado en Modelos de Naciones Unidas y en iniciativas de voluntariado comunitario.",
    interests: ["Biotecnología", "Ciencias aplicadas", "Innovación"],
  },
  {
    name: "Adrian David Segovia Zurita",
    role: "STEM · Marketing",
    bio: "Forma parte del equipo HERC en las áreas STEM y Marketing. Le interesan biomecánica, divulgación técnica, entrenamiento físico y el desarrollo de proyectos creativos y tecnológicos.",
    interests: ["STEM", "Marketing", "Biomecánica"],
  },
  {
    name: "Octavio Andrés Pereyra Paticú",
    bio: "Divulgador científico y competidor de robótica interesado en ingeniería, programación y resolución de problemas. Su biografía registra participación en Infomatrix World Finals y NASA Space Apps Challenge, junto con actividades de divulgación STEAM.",
    interests: ["Robótica", "Programación", "Divulgación STEAM"],
  },
  {
    name: "Noemí Lidia Roca Salazar",
    role: "Liderazgo de Marketing",
    bio: "Interesada en ciencia, tecnología, liderazgo e impacto social. Tiene experiencia en marketing y comunicación, ha organizado actividades de divulgación y voluntariado, y lidera el área de Marketing del equipo boliviano NASA HERC, según su biografía.",
    interests: ["Marketing", "Comunicación", "Ciencia de datos"],
  },
  {
    name: "Hans Ballesteros Valladares",
    bio: "Se describe como curioso, responsable y motivado por aprender. Ha asumido responsabilidades estudiantiles y participado en Modelos de Naciones Unidas; valora el liderazgo, la organización, la empatía y el trabajo en equipo.",
    interests: ["Liderazgo", "Organización", "Trabajo en equipo"],
  },
];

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
  slug: string;
  title: string;
  category: string;
  /** Verified day of the activity as YYYY-MM-DD. Omit when source material conflicts. */
  date?: string;
  /** Final day for multi-day activities, as YYYY-MM-DD. */
  dateEnd?: string;
  dateNote?: string;
  time?: string;
  timeNote?: string;
  place?: string;
  summary: string;
  description: string;
  highlights: string[];
  access?: string;
  registration?: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  verificationNote?: string;
  /** Full https:// address with more information or registration. */
  link?: string;
};

export type ActivityStatus = "upcoming" | "completed" | "date-to-confirm";

const cinemaTalk = (slug: string, topic: string, date: string, image: string): ActivityEvent => ({
  slug,
  title: `TALKS STEM · ${topic}`,
  category: "TALKS en el Cine CBA",
  date,
  place: "Cine CBA · Santa Cruz de la Sierra, Bolivia",
  summary: `Charla dinámica de divulgación científica y tecnológica dedicada a ${topic.toLowerCase()}.`,
  description:
    "TALKS STEM combina charlas, demostraciones y actividades participativas. Esta modalidad del Cine CBA está dirigida al público general.",
  highlights: [`Tema: ${topic}`, "Modalidad abierta al público"],
  access: "Entrada gratuita.",
  registration:
    "La inscripción aún no está habilitada. El equipo publicará aquí la información confirmada cuando abra el registro.",
  image,
  imageWidth: 1800,
  imageHeight: 1350,
  imageAlt: `Imagen referencial de divulgación científica para la charla TALKS STEM sobre ${topic.toLowerCase()}.`,
});

const schoolTalk = (
  event: Omit<ActivityEvent, "category" | "access"> & { category?: string; access?: string },
): ActivityEvent => ({
  ...event,
  category: "TALKS en colegios",
  image: withBaseUrl("/assets/activities/charlas-colegio.jpg"),
  imageAlt: "Una expositora presenta un tema ante estudiantes reunidos en un aula.",
  imageWidth: 1800,
  imageHeight: 1120,
  access: "Sesión coordinada con la institución; no abierta al público general.",
});
/**
 * Shown on /actividades in any order: days from today on appear as upcoming, earlier ones move
 * to "Actividades realizadas" by themselves.
 * Entry shape: { title: "Nombre", date: "2027-03-14", place: "Lugar", summary: "Qué se hará" }
 */
export const EVENTS: ActivityEvent[] = [
  {
    slug: "feria-stem-2027",
    title: "Feria STEM",
    category: "Feria y talleres",
    date: "2027-02-18",
    dateEnd: "2027-02-19",
    time: "09:00–12:00 · 14:30–18:00",
    place: "CBA, calle Sucre · Santa Cruz de la Sierra, Bolivia",
    summary:
      "Un encuentro de divulgación y experimentación que conecta ciencia, tecnología, ingeniería y matemáticas con la vida cotidiana.",
    description:
      "La feria está pensada especialmente para estudiantes de promoción y pre-promoción, y también contempla familias, docentes, universitarios y público curioso.",
    highlights: [
      "Stands interactivos y STEM Talks",
      "Talleres prácticos de diseño de puentes y lógica",
      "Observación solar guiada",
      "Participación de universidades y clubes de ciencia",
    ],
    access: "Abierta al público y gratuita.",
    registration:
      "Inscripción abierta para visitantes. La confirmación es inmediata; las propuestas expositoras quedan pendientes de revisión.",
    image: withBaseUrl("/assets/activities/feria-stem.jpg"),
    imageWidth: 1800,
    imageHeight: 1013,
    imageAlt: "Estudiantes trabajan alrededor de computadoras durante una actividad educativa.",
  },
  {
    slug: "cientifico-por-un-dia-2027",
    title: "Científico por un Día",
    category: "Experiencia STEM",
    date: "2027-02-13",
    time: "Inicio 14:30 · cierre por confirmar",
    timeNote:
      "El resumen general indica cierre a las 21:30; el cronograma compartido termina a las 21:00.",
    place: "CBA · Santa Cruz de la Sierra, Bolivia",
    summary:
      "Una experiencia interactiva para estudiantes de secundaria que eligen dos de cinco áreas STEM y las exploran en dos recorridos prácticos.",
    description:
      "Cada participante selecciona dos áreas entre Ciencias Naturales, Tecnología y Robótica, Ingeniería, Astronomía y Matemáticas para explorar mediante talleres, experimentos y desafíos.",
    highlights: [
      "Inauguración a las 14:30",
      "Primer recorrido: 15:15–17:45",
      "Pausa: 17:45",
      "Segundo recorrido: 18:45–20:45",
      "El cronograma indica cierre a las 21:00; confirmar la hora final",
    ],
    access: "Actividad gratuita para estudiantes de secundaria.",
    registration: "Inscripción abierta con confirmación inmediata.",
    image: withBaseUrl("/assets/activities/cientifico-por-un-dia.jpg"),
    imageWidth: 1800,
    imageHeight: 1200,
    imageAlt: "Una persona realiza una demostración de laboratorio con una esfera luminosa.",
  },
  cinemaTalk(
    "talks-cine-stem-world-2027",
    "STEM World",
    "2027-01-20",
    withBaseUrl("/assets/activities/charlas-cine.jpg"),
  ),
  cinemaTalk(
    "talks-cine-tecnologia-2027",
    "Tecnología",
    "2027-01-27",
    withBaseUrl("/assets/activities/charlas-cine.jpg"),
  ),
  cinemaTalk(
    "talks-cine-bioquimica-2027",
    "Bioquímica",
    "2027-02-04",
    withBaseUrl("/assets/activities/charlas-cine.jpg"),
  ),
  cinemaTalk(
    "talks-cine-fisica-ciencia-2027",
    "Física y Ciencia",
    "2027-02-12",
    withBaseUrl("/assets/activities/charlas-cine.jpg"),
  ),
  cinemaTalk(
    "talks-cine-matematica-2027",
    "Matemática",
    "2027-02-15",
    withBaseUrl("/assets/activities/charlas-cine.jpg"),
  ),
  schoolTalk({
    slug: "talks-colegio-saint-patrick-2026",
    title: "TALKS en colegios · Matemáticas: más allá de los números",
    category: "TALKS en colegios",
    date: "2026-11-20",
    place: "Saint Patrick",
    summary: "Sesión de divulgación sobre matemáticas coordinada con la institución.",
    description:
      "La modalidad TALKS en Colegios se coordina con cada institución y no está abierta al público general.",
    highlights: [
      "Tema: Matemáticas: más allá de los números",
      "Actividad coordinada con el colegio",
    ],
    image: outreachImage,
    imageAlt:
      "Estudiantes participan en una actividad de divulgación; imagen referencial para TALKS en colegios.",
  }),
  schoolTalk({
    slug: "talks-colegio-simon-bolivar-2026",
    title: "TALKS en colegios · La química del cerebro",
    category: "TALKS en colegios",
    date: "2026-11-23",
    place: "Simón Bolívar",
    summary: "Sesión escolar sobre química del cerebro, amor, adicción y estado de ánimo.",
    description:
      "La modalidad TALKS en Colegios se coordina con cada institución y no está abierta al público general.",
    highlights: [
      "Tema: La química del cerebro: amor, adicción y estado de ánimo",
      "Actividad coordinada con el colegio",
    ],
    image: outreachImage,
    imageAlt:
      "Estudiantes participan en una actividad de divulgación; imagen referencial para TALKS en colegios.",
  }),
  schoolTalk({
    slug: "talks-colegio-la-santa-cruz-ii-2026",
    title: "TALKS en colegios · Más allá de Chat GPT",
    category: "TALKS en colegios",
    date: "2026-11-25",
    place: "La Santa Cruz II",
    summary: "Sesión escolar de divulgación sobre inteligencia artificial y Chat GPT.",
    description:
      "La modalidad TALKS en Colegios se coordina con cada institución y no está abierta al público general.",
    highlights: ["Tema: Más allá de Chat GPT", "Actividad coordinada con el colegio"],
    image: withBaseUrl("/assets/nasa/education/cadre-autonomy-test.webp"),
    imageAlt:
      "Rover de investigación durante una prueba de autonomía; imagen referencial para una charla sobre inteligencia artificial.",
  }),
  schoolTalk({
    slug: "talks-colegio-aizama-2026",
    title: "TALKS en colegios · ¿Qué hay detrás de un proyecto de robótica?",
    category: "TALKS en colegios",
    date: "2026-11-27",
    place: "Aizama",
    summary:
      "Sesión escolar sobre el trabajo de diseño y desarrollo que hay detrás de un proyecto de robótica.",
    description:
      "La modalidad TALKS en Colegios se coordina con cada institución y no está abierta al público general.",
    highlights: [
      "Tema: ¿Qué hay detrás de un proyecto de robótica?",
      "Actividad coordinada con el colegio",
    ],
    image: withBaseUrl("/assets/nasa/education/cadre-autonomy-test.webp"),
    imageAlt:
      "Rover de investigación durante una prueba de autonomía; imagen referencial para TALKS de robótica.",
  }),
  schoolTalk({
    slug: "talks-colegio-cristo-rey-fisica-cohetes-fecha-pendiente",
    title: "TALKS en colegios · La física detrás de los cohetes",
    dateNote: "Fecha y año por confirmar",
    place: "Cristo Rey",
    summary: "Sesión escolar en Cristo Rey sobre la física detrás de los cohetes.",
    description:
      "El resumen de actividades ubica esta charla en febrero, pero advierte que el año podría ser 2026 o 2027. La fecha no se presenta como confirmada.",
    highlights: ["Tema: La física detrás de los cohetes"],
    image: withBaseUrl("/assets/nasa/education/aerospace-wind-tunnel.webp"),
    imageAlt:
      "Ala de aeronave a escala preparada para una prueba en túnel de viento; imagen referencial para una charla de física.",
    verificationNote: "Confirmar fecha y año antes de publicar una convocatoria.",
  }),
  schoolTalk({
    slug: "talks-colegio-mayor-san-pablo-fecha-pendiente",
    title: "TALKS en colegios · Mayor San Pablo",
    dateNote: "Fecha y año por confirmar",
    place: "Mayor San Pablo",
    summary:
      "Actividad TALKS registrada para esta institución; el tema y otros detalles están pendientes de completar.",
    description:
      "El resumen compartido menciona Mayor San Pablo en el bloque de actividades escolares de febrero, pero indica que falta información y que el año podría ser 2026 o 2027.",
    highlights: ["Tema y detalles por confirmar"],
    image: outreachImage,
    imageAlt:
      "Estudiantes participan en una actividad de divulgación; imagen referencial para TALKS en colegios.",
    verificationNote:
      "Completar el tema y confirmar la fecha y el año antes de publicar una convocatoria.",
  }),
  schoolTalk({
    slug: "talks-colegio-amadeus-mozart-quimica-fecha-pendiente",
    title: "TALKS en colegios · La química en todas partes",
    dateNote: "Fecha y año por confirmar",
    place: "Amadeus Mozart 1",
    summary: "Sesión escolar sobre la ciencia detrás de situaciones cotidianas.",
    description:
      "El resumen de actividades ubica esta charla en febrero, pero advierte que el año podría ser 2026 o 2027. La fecha no se presenta como confirmada.",
    highlights: ["Tema: La química en todas partes: la ciencia detrás de lo cotidiano"],
    image: outreachImage,
    imageAlt:
      "Estudiantes participan en una actividad de divulgación; imagen referencial para una charla de química.",
    verificationNote: "Confirmar fecha/año antes de publicar una convocatoria.",
  }),
  schoolTalk({
    slug: "talks-colegio-juan-pablo-ii-bacterias-fecha-pendiente",
    title: "TALKS en colegios · Lenguaje y coordinación de las bacterias",
    dateNote: "Fecha y año por confirmar",
    place: "Juan Pablo II",
    summary: "Sesión escolar sobre comunicación y coordinación social de las bacterias.",
    description:
      "El resumen de actividades ubica esta charla en febrero, pero advierte que el año podría ser 2026 o 2027. La fecha no se presenta como confirmada.",
    highlights: ["Tema: El lenguaje secreto y coordinación social de las bacterias"],
    image: outreachImage,
    imageAlt:
      "Estudiantes participan en una actividad de divulgación; imagen referencial para una charla científica.",
    verificationNote: "Confirmar fecha/año antes de publicar una convocatoria.",
  }),
  schoolTalk({
    slug: "talks-colegio-bautista-exploracion-espacial-fecha-pendiente",
    title: "TALKS en colegios · Física de la exploración espacial",
    dateNote: "Fecha y año por confirmar",
    place: "Colegio Bautista",
    summary:
      "Sesión escolar sobre la física que conecta la Tierra con la exploración de otros planetas.",
    description:
      "El resumen de actividades ubica esta charla en febrero, pero advierte que el año podría ser 2026 o 2027. La fecha no se presenta como confirmada.",
    highlights: [
      "Tema: La física detrás de la exploración espacial: de la Tierra a otros planetas",
    ],
    image: withBaseUrl("/assets/nasa/education/artemis-lunar-crater.webp"),
    imageAlt:
      "Superficie lunar y sombras de cráter; imagen referencial para una charla de exploración espacial.",
    verificationNote: "Confirmar fecha/año antes de publicar una convocatoria.",
  }),
];

export type Resource = { title: string; kind: string; description: string; href: string };
export const RESOURCES: Resource[] = [];

/** Splits activities into upcoming (soonest first) and past (latest first); today counts as upcoming. */
export function splitEvents(events: ActivityEvent[], today: string) {
  const byDate = (a: ActivityEvent, b: ActivityEvent) => (a.date ?? "").localeCompare(b.date ?? "");
  return {
    upcoming: events
      .filter((event) => event.date !== undefined && event.date >= today)
      .sort(byDate),
    past: events
      .filter((event) => event.date !== undefined && event.date < today)
      .sort(byDate)
      .reverse(),
    unconfirmed: events.filter((event) => event.date === undefined),
  };
}

export function getActivityStatus(event: ActivityEvent, today: string): ActivityStatus {
  if (!event.date) return "date-to-confirm";
  return event.date >= today ? "upcoming" : "completed";
}

/** Date key in the visitor's local timezone; event dates are local calendar dates, not UTC instants. */
export function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function filterActivityEvents(events: ActivityEvent[], category: string) {
  return category === "Todas" ? events : events.filter((event) => event.category === category);
}

const DATE_FORMAT = new Intl.DateTimeFormat("es", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const formatEventDate = (date: string) => DATE_FORMAT.format(new Date(`${date}T00:00:00Z`));
export const formatEventDateRange = (date: string, dateEnd?: string) => {
  if (!dateEnd) return formatEventDate(date);
  const start = new Date(`${date}T00:00:00Z`);
  const end = new Date(`${dateEnd}T00:00:00Z`);
  if (
    start.getUTCMonth() === end.getUTCMonth() &&
    start.getUTCFullYear() === end.getUTCFullYear()
  ) {
    return `${start.getUTCDate()}–${DATE_FORMAT.format(end)}`;
  }
  return `${formatEventDate(date)} – ${formatEventDate(dateEnd)}`;
};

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
    if (member.role !== undefined && blank(member.role))
      problems.push(`Integrantes: "${member.name}" no tiene rol`);
    if (member.area !== undefined && !TEAM_AREAS.some((area) => area.id === member.area)) {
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
    if (blank(event.slug)) problems.push(`Actividades: "${event.title}" necesita un identificador`);
    if (blank(event.title)) problems.push("Actividades: hay una entrada sin título");
    if (blank(event.summary)) problems.push(`Actividades: "${event.title}" no tiene descripción`);
    if (blank(event.category))
      problems.push(`Actividades: "${event.title}" necesita una categoría`);
    if (event.date ? !isRealDay(event.date) : blank(event.dateNote ?? "")) {
      problems.push(
        `Actividades: "${event.title}" necesita una fecha válida o una nota de confirmación`,
      );
    }
    if (event.dateEnd && (!event.date || !isRealDay(event.dateEnd) || event.dateEnd < event.date)) {
      problems.push(
        `Actividades: "${event.title}" necesita un último día válido posterior a su fecha de inicio`,
      );
    }
    checkAddress(`Actividades: "${event.title}"`, event.link);
  }
  checkRepeated(
    "Actividades",
    events.map((event) => event.slug),
  );

  return problems;
}
