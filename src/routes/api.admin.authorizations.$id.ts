import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { apiRoute, apiSuccess, parseJson, requirePermission, requireSameOrigin } from "../server/api";
import { authorizationStatusSchema, updateParticipantAuthorization } from "../server/operations";

export const Route = createFileRoute("/api/admin/authorizations/$id")({
  server: {
    handlers: {
      PATCH: ({ request, params }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          const identity = await requirePermission(request, "registrations.manage");
          const id = z.uuid().parse(params.id);
          const input = await parseJson(request, authorizationStatusSchema);
          return apiSuccess(await updateParticipantAuthorization(id, input.status, identity));
        }),
    },
  },
});
