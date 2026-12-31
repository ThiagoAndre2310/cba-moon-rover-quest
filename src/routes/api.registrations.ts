import { createFileRoute } from "@tanstack/react-router";

import { apiRoute, apiSuccess, parseJson, requireSameOrigin } from "../server/api";
import { enforcePublicSubmissionLimit } from "../server/public-rate-limit";
import { createRegistration, registrationSchema } from "../server/operations";

export const Route = createFileRoute("/api/registrations")({
  server: {
    handlers: {
      POST: ({ request }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          await enforcePublicSubmissionLimit(request, "registrations");
          const input = await parseJson(request, registrationSchema);
          const result = await createRegistration(input);
          return apiSuccess(result, result.repeated ? 200 : 201);
        }),
    },
  },
});
