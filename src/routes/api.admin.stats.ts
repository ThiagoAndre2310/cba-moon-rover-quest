import { createFileRoute } from "@tanstack/react-router";

import { apiRoute, apiSuccess, requirePermission } from "../server/api";
import { getAdminStats } from "../server/operations";

export const Route = createFileRoute("/api/admin/stats")({
  server: {
    handlers: {
      GET: ({ request }) =>
        apiRoute(async () => {
          await requirePermission(request, "panel.access");
          return apiSuccess(await getAdminStats());
        }),
    },
  },
});
