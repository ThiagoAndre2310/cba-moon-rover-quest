export const CATEGORIES = [
  { id: "fisica", label: "Física" },
  { id: "matematicas", label: "Matemáticas" },
  { id: "ingenieria", label: "Ingeniería" },
  { id: "programacion", label: "Programación" },
  { id: "astronomia", label: "Astronomía" },
  { id: "robotica", label: "Robótica" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const categoryLabel = (id: CategoryId) =>
  CATEGORIES.find((category) => category.id === id)?.label ?? id;

export const isCategoryId = (value: string): value is CategoryId =>
  CATEGORIES.some((category) => category.id === value);

export type DiagramId =
  | "pendiente"
  | "transmision"
  | "triangulos"
  | "huella"
  | "simulacion"
  | "gravedad"
  | "lazo"
  | "giro";

export type ArticleMeta = {
  /** Last part of the article's address; never change it once published. */
  slug: string;
  title: string;
  summary: string;
  category: CategoryId;
  /** Whole minutes at 200 words per minute; a test keeps it in step with the body. */
  readingMinutes: number;
  cover: { src: string; alt: string; width: number; height: number };
  /** Extra words the search should find. */
  keywords: string[];
  featured?: boolean;
};

/**
 * Text fields accept inline maths between $ signs (LaTeX) and **bold**.
 * Every "heading" becomes an entry of the table of contents.
 */
export type ArticleBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "equation"; tex: string; note?: string }
  | { type: "example"; title: string; steps: string[] }
  | { type: "note"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "diagram"; diagram: DiagramId; caption: string };

export type ArticleReference = { text: string; url?: string };

export type ArticleBody = {
  blocks: ArticleBlock[];
  references: ArticleReference[];
};

const blockText = (block: ArticleBlock): string => {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "equation":
      return block.note ?? "";
    case "example":
      return `${block.title} ${block.steps.join(" ")}`;
    case "code":
      return block.code;
    case "diagram":
      return block.caption;
    default:
      return block.text;
  }
};

export function readingMinutes(body: ArticleBody) {
  const words = body.blocks.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const tableOfContents = (body: ArticleBody) =>
  body.blocks.flatMap((block) =>
    block.type === "heading" ? [{ id: block.id, text: block.text }] : [],
  );

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Articles of a category (empty = all) that contain every word of the query, ignoring accents and case. */
export function filterArticles(articles: ArticleMeta[], query: string, category: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return articles.filter((article) => {
    if (category !== "" && article.category !== category) return false;
    const haystack = normalize(
      [article.title, article.summary, categoryLabel(article.category), ...article.keywords].join(" "),
    );
    return words.every((word) => haystack.includes(word));
  });
}

/** Other articles to read next: same category first, then by shared keywords, then list order. */
export function relatedArticles(articles: ArticleMeta[], slug: string, limit = 3) {
  const current = articles.find((article) => article.slug === slug);
  if (!current) return [];
  const score = (article: ArticleMeta) =>
    (article.category === current.category ? 10 : 0) +
    article.keywords.filter((keyword) => current.keywords.includes(keyword)).length;
  return articles
    .filter((article) => article.slug !== slug)
    .map((article, index) => ({ article, index, score: score(article) }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.article);
}

/** Neighbours in list order; the ends have no previous or next. */
export function adjacentArticles(articles: ArticleMeta[], slug: string) {
  const index = articles.findIndex((article) => article.slug === slug);
  if (index === -1) return {};
  const previous = articles[index - 1];
  const next = articles[index + 1];
  return { ...(previous ? { previous } : {}), ...(next ? { next } : {}) };
}
