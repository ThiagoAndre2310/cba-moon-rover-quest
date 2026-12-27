import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { NAV_ITEMS } from "@/components/site/content";
import {
  EVENTS,
  MENTORS,
  PARTNERS,
  TEAM_MEMBERS,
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
