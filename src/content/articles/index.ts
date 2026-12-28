import cadImage from "@/assets/cad-design.jpg";
import fieldImage from "@/assets/field-test.jpg";
import terrainImage from "@/assets/hero-rover.jpg";
import lunarImage from "@/assets/lunar-horizon.jpg";
import hubImage from "@/assets/stem-hub.jpg";
import tableImage from "@/assets/team-table.jpg";
import wheelImage from "@/assets/wheel-detail.jpg";
import workshopImage from "@/assets/workshop-build.jpg";

import type { ArticleBody, ArticleMeta } from "./types";

/**
 * The Hub's library, in reading order (previous/next follow it). Only what cards and search need
 * lives here; each article's text is its own file in ./bodies, loaded when the article opens.
 * To add an article: one entry here, one file in ./bodies and one line in BODIES below.
 */
export const ARTICLES: ArticleMeta[] = [
  {
    slug: "gravedad-luna-y-marte",
    title: "La gravedad en la Luna y en Marte",
    summary:
      "De dónde sale el valor de g, por qué cambia de un mundo a otro y qué significa para un vehículo que pesa menos pero tiene la misma masa.",
    category: "astronomia",
    readingMinutes: 3,
    cover: {
      src: lunarImage,
      alt: "Horizonte de un paisaje lunar con la Tierra sobre el cielo negro",
      width: 1792,
      height: 1008,
    },
    keywords: ["peso", "masa", "gravitación", "frenado", "tracción", "planetas"],
    featured: true,
  },
  {
    slug: "fuerza-en-pendiente",
    title: "¿Cuánta fuerza cuesta subir una pendiente?",
    summary:
      "El plano inclinado, la resistencia a la rodadura y la potencia: tres ideas para estimar el esfuerzo de llevar un rover cuesta arriba.",
    category: "fisica",
    readingMinutes: 3,
    cover: {
      src: fieldImage,
      alt: "Un rover de propulsión humana detenido en un circuito de pruebas al aire libre",
      width: 1152,
      height: 1440,
    },
    keywords: ["plano inclinado", "peso", "rodadura", "potencia", "energía", "fricción"],
    featured: true,
  },
  {
    slug: "relacion-de-transmision",
    title: "Relación de transmisión: la aritmética de los engranajes",
    summary:
      "Contar dientes basta para saber cuánto avanza una rueda por cada vuelta de pedal y cuánta fuerza llega al suelo.",
    category: "matematicas",
    readingMinutes: 3,
    cover: {
      src: hubImage,
      alt: "Manos de estudiantes arman un mecanismo de engranajes sobre una mesa de trabajo",
      width: 1152,
      height: 1440,
    },
    keywords: ["engranajes", "proporción", "torque", "par", "pedal", "cadena", "potencia"],
    featured: true,
  },
  {
    slug: "triangulos-en-el-chasis",
    title: "Por qué los triángulos sostienen un chasis",
    summary:
      "Un cuadrado articulado se deforma; un triángulo no. La idea detrás de las estructuras reticuladas y cómo calcular el esfuerzo de una barra.",
    category: "ingenieria",
    readingMinutes: 3,
    cover: {
      src: workshopImage,
      alt: "Estudiantes ajustan el chasis de aluminio de un rover en el taller",
      width: 1152,
      height: 1440,
    },
    keywords: ["estructura", "armadura", "esfuerzo", "tensión", "compresión", "aluminio", "estática"],
  },
  {
    slug: "ruedas-sin-aire",
    title: "Ruedas sin aire: presión de contacto y terreno suelto",
    summary:
      "Por qué una rueda que se deforma se hunde menos, y cómo se mide la rigidez de una rueda que no puede pincharse.",
    category: "ingenieria",
    readingMinutes: 3,
    cover: {
      src: wheelImage,
      alt: "Detalle de una rueda de rover sin neumático de aire sobre terreno suelto",
      width: 1152,
      height: 1440,
    },
    keywords: ["presión", "huella", "regolito", "rigidez", "tracción", "suelo"],
  },
  {
    slug: "geometria-del-giro",
    title: "Geometría del giro: por qué las ruedas no apuntan igual",
    summary:
      "En una curva cada rueda recorre un círculo distinto. Con trigonometría básica se calcula el ángulo que necesita cada una.",
    category: "matematicas",
    readingMinutes: 3,
    cover: {
      src: tableImage,
      alt: "Vista cenital de una mesa de taller con planos de un rover y varias manos señalando el diseño",
      width: 1152,
      height: 1440,
    },
    keywords: ["dirección", "Ackermann", "trigonometría", "tangente", "radio de giro", "curva"],
  },
  {
    slug: "simular-el-rover-en-codigo",
    title: "Simular antes de construir: un rover en veinte líneas",
    summary:
      "Un programa corto en Python que avanza el tiempo paso a paso y predice cómo acelera un vehículo en una pendiente.",
    category: "programacion",
    readingMinutes: 3,
    cover: {
      src: cadImage,
      alt: "Un estudiante revisa el modelo de un rover en la pantalla de una computadora",
      width: 1536,
      height: 1024,
    },
    keywords: ["Python", "código", "simulación", "Euler", "modelo", "aceleración", "pendiente"],
  },
  {
    slug: "lazo-de-control",
    title: "Sensores y lazos de control: cómo se corrige un robot",
    summary:
      "Medir, comparar y corregir: el ciclo de realimentación que usan los robots para mantener una velocidad o una dirección.",
    category: "robotica",
    readingMinutes: 3,
    cover: {
      src: terrainImage,
      alt: "Un rover avanza sobre un terreno rocoso",
      width: 1792,
      height: 1008,
    },
    keywords: ["realimentación", "sensor", "controlador", "proporcional", "PID", "error", "simulación"],
  },
];

const BODIES: Record<string, () => Promise<{ default: ArticleBody }>> = {
  "gravedad-luna-y-marte": () => import("./bodies/gravedad-luna-y-marte"),
  "fuerza-en-pendiente": () => import("./bodies/fuerza-en-pendiente"),
  "relacion-de-transmision": () => import("./bodies/relacion-de-transmision"),
  "triangulos-en-el-chasis": () => import("./bodies/triangulos-en-el-chasis"),
  "ruedas-sin-aire": () => import("./bodies/ruedas-sin-aire"),
  "geometria-del-giro": () => import("./bodies/geometria-del-giro"),
  "simular-el-rover-en-codigo": () => import("./bodies/simular-el-rover-en-codigo"),
  "lazo-de-control": () => import("./bodies/lazo-de-control"),
};

export const findArticle = (slug: string) => ARTICLES.find((article) => article.slug === slug);

export async function loadArticleBody(slug: string): Promise<ArticleBody | undefined> {
  const load = BODIES[slug];
  return load ? (await load()).default : undefined;
}
