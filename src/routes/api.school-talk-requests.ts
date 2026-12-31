import { createFileRoute } from "@tanstack/react-router";

import { apiRoute, apiSuccess, parseJson, requireSameOrigin } from "../server/api";
import { createSchoolTalkRequest, schoolTalkRequestSchema } from "../server/operations";
import { enforcePublicSubmissionLimit } from "../server/public-rate-limit";

export const Route = createFileRoute("/api/school-talk-requests")({
  server: {
    handlers: {
      POST: ({ request }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          await enforcePublicSubmissionLimit(request, "school_talk_requests");
          const input = await parseJson(request, schoolTalkRequestSchema);
          const result = await createSchoolTalkRequest(input);
          return apiSuccess(result, result.repeated ? 200 : 201);
        }),
    },
  },
});
