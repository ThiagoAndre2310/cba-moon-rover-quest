import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { ApiError, apiRoute, apiSuccess } from "../server/api";
import { getPublicEvent } from "../server/operations";

export const Route = createFileRoute("/api/activities/$slug")({
  server: {
    handlers: {
      GET: ({ params }) =>
        apiRoute(async () => {
          const slug = z.string().trim().min(1).max(160).parse(params.slug);
          const event = await getPublicEvent(slug);
          if (!event)
            throw new ApiError(
              404,
              "ACTIVITY_NOT_FOUND",
              "No se encontró la actividad solicitada.",
            );
          return apiSuccess(event);
        }),
    },
  },
});
