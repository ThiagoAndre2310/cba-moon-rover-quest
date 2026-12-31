import { createFileRoute } from "@tanstack/react-router";

import { apiRoute, apiSuccess, parseJson, requireSameOrigin } from "../server/api";
import { createExhibitorProject, exhibitorProjectSchema } from "../server/operations";
import { enforcePublicSubmissionLimit } from "../server/public-rate-limit";

export const Route = createFileRoute("/api/exhibitor-projects")({
  server: {
    handlers: {
      POST: ({ request }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          await enforcePublicSubmissionLimit(request, "exhibitor_projects");
          const input = await parseJson(request, exhibitorProjectSchema);
          const result = await createExhibitorProject(input);
          return apiSuccess(result, result.repeated ? 200 : 201);
        }),
    },
  },
});
