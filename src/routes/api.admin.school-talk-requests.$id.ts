import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import {
  apiRoute,
  apiSuccess,
  parseJson,
  requirePermission,
  requireSameOrigin,
} from "../server/api";
import { schoolTalkStatusSchema, updateSchoolTalkRequest } from "../server/operations";

export const Route = createFileRoute("/api/admin/school-talk-requests/$id")({
  server: {
    handlers: {
      PATCH: ({ request, params }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          const identity = await requirePermission(request, "requests.manage");
          const id = z.uuid().parse(params.id);
          const input = await parseJson(request, schoolTalkStatusSchema);
          return apiSuccess(await updateSchoolTalkRequest(id, input.status, input.reviewNote, identity));
        }),
    },
  },
});
