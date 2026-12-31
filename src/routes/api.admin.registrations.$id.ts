import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import {
  apiRoute,
  apiSuccess,
  parseJson,
  requirePermission,
  requireSameOrigin,
} from "../server/api";
import { registrationStatusSchema, updateRegistrationStatus } from "../server/operations";

export const Route = createFileRoute("/api/admin/registrations/$id")({
  server: {
    handlers: {
      PATCH: ({ request, params }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          const identity = await requirePermission(request, "registrations.manage");
          const id = z.uuid().parse(params.id);
          const input = await parseJson(request, registrationStatusSchema);
          return apiSuccess(await updateRegistrationStatus(id, input.status, identity));
        }),
    },
  },
});
