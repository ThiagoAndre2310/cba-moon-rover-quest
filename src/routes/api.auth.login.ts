import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { ApiError, apiRoute, apiSuccess, parseJson, requireSameOrigin } from "../server/api";
import { loginAdmin, sessionCookie } from "../server/auth";

const loginSchema = z
  .object({
    email: z.email().max(254),
    password: z.string().min(1).max(128),
  })
  .strict();

export const Route = createFileRoute("/api/auth/login")({
  server: {
    handlers: {
      POST: ({ request }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          const input = await parseJson(request, loginSchema);
          const result = await loginAdmin(input.email, input.password);
          if (!result.ok) {
            throw new ApiError(
              result.status,
              result.status === 429 ? "RATE_LIMITED" : "INVALID_CREDENTIALS",
              result.message,
            );
          }
          const secure =
            new URL(request.url).protocol === "https:" || process.env["NODE_ENV"] === "production";
          return apiSuccess({ identity: result.identity }, 200, {
            "set-cookie": sessionCookie(result.token, secure),
          });
        }),
    },
  },
});
