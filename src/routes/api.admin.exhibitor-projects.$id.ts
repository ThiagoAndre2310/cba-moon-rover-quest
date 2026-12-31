import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import {
  apiRoute,
  apiSuccess,
  parseJson,
  requirePermission,
  requireSameOrigin,
} from "../server/api";
import { exhibitorProjectStatusSchema, updateExhibitorProject } from "../server/operations";

export const Route = createFileRoute("/api/admin/exhibitor-projects/$id")({
  server: {
    handlers: {
      PATCH: ({ request, params }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          const identity = await requirePermission(request, "requests.manage");
          const id = z.uuid().parse(params.id);
          const input = await parseJson(request, exhibitorProjectStatusSchema);
          return apiSuccess(await updateExhibitorProject(id, input.status, input.reviewNote, identity));
        }),
    },
  },
});
