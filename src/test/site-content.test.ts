import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { NAV_ITEMS } from "@/components/site/content";
import {
  EVENTS,
  MENTORS,
  PARTNERS,
  TEAM_MEMBERS,
  contentProblems,
  filterActivityEvents,
  localDateKey,
  splitEvents,
  type ActivityEvent,
} from "@/components/site/data";
import { routeTree } from "@/routeTree.gen";

describe("Site pages", () => {
  it("has exactly four main pages in the menu and each one resolves", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(NAV_ITEMS.map((item) => item.to)).toEqual([
      "/",
      "/educacion",
      "/equipo",
      "/actividades",
    ]);
    for (const item of NAV_ITEMS) {
      expect(router.matchRoutes(item.to).at(-1)?.routeId).not.toBe(rootRouteId);
    }
    expect(router.matchRoutes("/multimedia").at(-1)?.routeId).toBe(rootRouteId);
  });
});

describe("Activities agenda", () => {
  const event = (title: string, date: string): ActivityEvent => ({
    slug: title.toLowerCase(),
    title,
    category: "Prueba",
    date,
    summary: "Resumen de prueba.",
    description: "Detalle de prueba.",
    highlights: [],
    image: "/assets/outreach-stem.jpg",
    imageAlt: "Imagen de prueba.",
  });

  it("lists today and later as upcoming, soonest first, and earlier days as past, latest first", () => {
    const events = [
      event("after", "2027-03-10"),
      event("old", "2026-11-02"),
      event("today", "2027-01-15"),
      event("yesterday", "2027-01-14"),
    ];

    const { upcoming, past } = splitEvents(events, "2027-01-15");

    expect(upcoming.map((item) => item.title)).toEqual(["today", "after"]);
    expect(past.map((item) => item.title)).toEqual(["yesterday", "old"]);
  });

  it("keeps dates without confirmation separate and filters the supplied events by category", () => {
    const { upcoming, past, unconfirmed } = splitEvents(EVENTS, "2026-12-28");

    expect(EVENTS).toHaveLength(16);
    expect(upcoming).toHaveLength(7);
    expect(past).toHaveLength(4);
    expect(unconfirmed).toHaveLength(5);
    expect(filterActivityEvents(EVENTS, "TALKS en el Cine CBA")).toHaveLength(5);
    expect(filterActivityEvents(EVENTS, "TALKS en colegios")).toHaveLength(9);
  });

  it("creates the comparison date in the visitor's local timezone", () => {
    expect(localDateKey(new Date(2027, 1, 6, 23, 30))).toBe("2027-02-06");
  });
});

// Flip this guard only together with real data supplied by the team.
describe("Team-supplied content", () => {
  it("publishes the supplied member biographies and activity list while leaving unprovided mentors and partners empty", () => {
    expect([TEAM_MEMBERS, MENTORS, PARTNERS, EVENTS].map((list) => list.length)).toEqual([
      29, 0, 0, 16,
    ]);
    expect(TEAM_MEMBERS.every((member) => member.bio?.trim())).toBe(true);
  });
});

describe("Checks on team-supplied entries", () => {
  const empty = { members: [], mentors: [], partners: [], events: [] };

  it("accepts complete entries", () => {
    expect(
      contentProblems({
        members: [{ name: "A", role: "Rol", area: "mecanica" }],
        mentors: [{ name: "B" }],
        partners: [{ name: "C", url: "https://example.org" }],
        events: [eventFixture("D", "2027-02-28")],
      }),
    ).toEqual([]);
  });

  it("flags a day that does not exist, a missing role, a repeated name and a non-https address", () => {
    expect(contentProblems({ ...empty, events: [eventFixture("D", "2027-02-30")] })).toHaveLength(
      1,
    );
    expect(
      contentProblems({ ...empty, members: [{ name: "A", role: " ", area: "diseno" }] }),
    ).toHaveLength(1);
    expect(contentProblems({ ...empty, mentors: [{ name: "B" }, { name: "b " }] })).toHaveLength(1);
    expect(
      contentProblems({ ...empty, partners: [{ name: "C", url: "www.example.org" }] }),
    ).toHaveLength(1);
  });

  it("finds nothing wrong with what the site publishes", () => {
    expect(
      contentProblems({
        members: TEAM_MEMBERS,
        mentors: MENTORS,
        partners: PARTNERS,
        events: EVENTS,
      }),
    ).toEqual([]);
  });
});

function eventFixture(title: string, date: string): ActivityEvent {
  return {
    slug: title.toLowerCase(),
    title,
    category: "Prueba",
    date,
    summary: "Resumen.",
    description: "Detalle.",
    highlights: [],
    image: "/assets/outreach-stem.jpg",
    imageAlt: "Imagen de prueba.",
  };
}
