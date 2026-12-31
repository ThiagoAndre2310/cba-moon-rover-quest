import { createFileRoute } from "@tanstack/react-router";

import { ApiError, apiRoute, apiSuccess } from "../server/api";
import { getAdminSession, hasPermission } from "../server/auth";

export const Route = createFileRoute("/api/auth/session")({
  server: {
    handlers: {
      GET: ({ request }) =>
        apiRoute(async () => {
          const identity = await getAdminSession(request);
          if (!hasPermission(identity, "panel.access")) {
            throw new ApiError(401, "UNAUTHENTICATED", "Inicia sesión para continuar.");
          }
          return apiSuccess({ authenticated: true, identity });
        }),
    },
  },
});
