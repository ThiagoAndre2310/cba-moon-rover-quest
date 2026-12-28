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
];

const BODIES: Record<string, () => Promise<{ default: ArticleBody }>> = {
  "gravedad-luna-y-marte": () => import("./bodies/gravedad-luna-y-marte"),
  "fuerza-en-pendiente": () => import("./bodies/fuerza-en-pendiente"),
  "relacion-de-transmision": () => import("./bodies/relacion-de-transmision"),
  "triangulos-en-el-chasis": () => import("./bodies/triangulos-en-el-chasis"),
};

export const findArticle = (slug: string) => ARTICLES.find((article) => article.slug === slug);

export async function loadArticleBody(slug: string): Promise<ArticleBody | undefined> {
  const load = BODIES[slug];
  return load ? (await load()).default : undefined;
}
