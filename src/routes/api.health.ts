import { createFileRoute } from "@tanstack/react-router";

import { apiRoute, apiSuccess } from "../server/api";
import { getDbPool } from "../server/db";

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: () =>
        apiRoute(async () => {
          await getDbPool().query("SELECT 1");
          return apiSuccess({ status: "ok", database: "connected" });
        }),
    },
  },
});
