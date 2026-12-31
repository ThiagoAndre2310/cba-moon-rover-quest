import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { apiRoute, apiSuccess, parsePage, requirePermission } from "../server/api";
import { listAdminExhibitorProjects } from "../server/operations";

export const Route = createFileRoute("/api/admin/exhibitor-projects")({
  server: {
    handlers: {
      GET: ({ request }) =>
        apiRoute(async () => {
          await requirePermission(request, "requests.manage");
          const url = new URL(request.url);
          const value = url.searchParams.get("status") ?? undefined;
          const status =
            value === undefined
              ? undefined
              : z.enum(["received", "reviewing", "info_requested", "accepted", "rejected", "withdrawn"]).parse(value);
          const page = parsePage(url.searchParams);
          return apiSuccess(
            await listAdminExhibitorProjects(page.page, page.pageSize, page.offset, status),
          );
        }),
    },
  },
});
