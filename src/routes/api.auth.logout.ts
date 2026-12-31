import { createFileRoute } from "@tanstack/react-router";

import { apiRoute, apiSuccess, requireSameOrigin } from "../server/api";
import { expiredSessionCookie, logoutAdmin } from "../server/auth";

export const Route = createFileRoute("/api/auth/logout")({
  server: {
    handlers: {
      POST: ({ request }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          await logoutAdmin(request);
          const secure =
            new URL(request.url).protocol === "https:" || process.env["NODE_ENV"] === "production";
          return apiSuccess({ ok: true }, 200, {
            "set-cookie": expiredSessionCookie(secure),
          });
        }),
    },
  },
});
