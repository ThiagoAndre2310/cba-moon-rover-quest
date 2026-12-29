import { describe, expect, it } from "vitest";

import { EDUCATION_ARTICLES, filterEducationArticles } from "@/components/site/education-articles";

describe("Educational Hub library", () => {
  it("has ten complete articles with distinct image assets and references", () => {
    expect(EDUCATION_ARTICLES).toHaveLength(10);
    expect(new Set(EDUCATION_ARTICLES.map((article) => article.image)).size).toBe(10);
    for (const article of EDUCATION_ARTICLES) {
      expect(article.sections.length).toBeGreaterThanOrEqual(4);
      expect(article.references.length).toBeGreaterThanOrEqual(2);
      expect(article.alt.trim().length).toBeGreaterThan(20);
    }
  });

  it("combines title/topic search, category and difficulty filters", () => {
    expect(filterEducationArticles(" planetarios ", "Ciencia planetaria", "Inicial").map((item) => item.slug)).toEqual(["planetary-rovers"]);
    expect(filterEducationArticles("robotica", "Robótica y software", "Avanzado").map((item) => item.slug)).toEqual(["ai-robotics"]);
    expect(filterEducationArticles("no such field note", "Todos los temas", "Todos los niveles")).toEqual([]);
  });
});
