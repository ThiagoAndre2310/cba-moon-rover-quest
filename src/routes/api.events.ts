import { createFileRoute } from "@tanstack/react-router";

import { ApiError, apiRoute, apiSuccess } from "../server/api";
import { listPublicEvents, publicEventQuerySchema } from "../server/operations";

export const Route = createFileRoute("/api/events")({
  server: {
    handlers: {
      GET: ({ request }) =>
        apiRoute(async () => {
          const query = publicEventQuerySchema.parse({
            activityType: new URL(request.url).searchParams.get("activityType") ?? undefined,
          });
          return apiSuccess(await listPublicEvents(query.activityType));
        }),
    },
  },
});
