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
  splitEvents,
  type ActivityEvent,
} from "@/components/site/data";
import { routeTree } from "@/routeTree.gen";

describe("Site pages", () => {
  it("has exactly four pages in the menu and each one resolves", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(NAV_ITEMS.map((item) => item.to)).toEqual(["/", "/educacion", "/equipo", "/actividades"]);
    for (const item of NAV_ITEMS) {
      expect(router.matchRoutes(item.to).at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });
});

describe("Activities agenda", () => {
  const event = (title: string, date: string): ActivityEvent => ({ title, date, summary: "" });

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
});

// Flip this guard only together with real data supplied by the team.
describe("Team-supplied content", () => {
  it("ships no members, mentors, partners or events until the team provides them", () => {
    expect([TEAM_MEMBERS, MENTORS, PARTNERS, EVENTS].map((list) => list.length)).toEqual([0, 0, 0, 0]);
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
        events: [{ title: "D", date: "2027-02-28", summary: "Resumen" }],
      }),
    ).toEqual([]);
  });

  it("flags a day that does not exist, a missing role, a repeated name and a non-https address", () => {
    expect(
      contentProblems({ ...empty, events: [{ title: "D", date: "2027-02-30", summary: "x" }] }),
    ).toHaveLength(1);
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
      contentProblems({ members: TEAM_MEMBERS, mentors: MENTORS, partners: PARTNERS, events: EVENTS }),
    ).toEqual([]);
  });
});
