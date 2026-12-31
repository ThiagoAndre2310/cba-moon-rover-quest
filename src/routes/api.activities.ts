import { createFileRoute } from "@tanstack/react-router";

import { apiRoute, apiSuccess } from "../server/api";
import { listPublicEvents, publicEventQuerySchema } from "../server/operations";

export const Route = createFileRoute("/api/activities")({
  server: {
    handlers: {
      GET: ({ request }) =>
        apiRoute(async () => {
          const query = publicEventQuerySchema.parse({
            activityType: new URL(request.url).searchParams.get("type") ?? undefined,
          });
          return apiSuccess(await listPublicEvents(query.activityType));
        }),
    },
  },
});
