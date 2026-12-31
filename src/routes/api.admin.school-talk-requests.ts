import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { apiRoute, apiSuccess, parsePage, requirePermission } from "../server/api";
import { listAdminSchoolTalkRequests } from "../server/operations";

export const Route = createFileRoute("/api/admin/school-talk-requests")({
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
              : z.enum(["received", "reviewing", "info_requested", "accepted", "rejected", "completed", "cancelled"]).parse(value);
          const page = parsePage(url.searchParams);
          return apiSuccess(
            await listAdminSchoolTalkRequests(page.page, page.pageSize, page.offset, status),
          );
        }),
    },
  },
});
