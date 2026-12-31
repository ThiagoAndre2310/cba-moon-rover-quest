import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { apiRoute, apiSuccess, parsePage, requirePermission } from "../server/api";
import { listAdminRegistrations } from "../server/operations";

export const Route = createFileRoute("/api/admin/registrations")({
  server: {
    handlers: {
      GET: ({ request }) =>
        apiRoute(async () => {
          await requirePermission(request, "registrations.manage");
          const url = new URL(request.url);
          const filters = z.object({
            status: z.enum(["confirmed", "cancelled"]).optional(),
            activityType: z.enum(["scientist_day", "cinema_talk", "stem_fair", "other"]).optional(),
            eventSlug: z.string().trim().min(1).max(160).optional(),
            search: z.string().trim().max(200).optional(),
          }).parse({
            status: url.searchParams.get("status") ?? undefined,
            activityType: url.searchParams.get("activityType") ?? undefined,
            eventSlug: url.searchParams.get("eventSlug") ?? undefined,
            search: url.searchParams.get("search") ?? undefined,
          });
          const page = parsePage(url.searchParams);
          return apiSuccess(
            await listAdminRegistrations(page.page, page.pageSize, page.offset, filters),
          );
        }),
    },
  },
});
