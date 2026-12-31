import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { apiRoute, requirePermission } from "../server/api";
import { privateFilePermission, readPrivateFile } from "../server/private-files";

export const Route = createFileRoute("/api/admin/files/$id")({
  server: {
    handlers: {
      GET: ({ request, params }) =>
        apiRoute(async () => {
          const id = z.uuid().parse(params.id);
          await requirePermission(request, "panel.access");
          const permission = await privateFilePermission(id);
          const identity = await requirePermission(request, permission);
          const file = await readPrivateFile(id, identity);
          const safeName = (file.original_name ?? "documento").replace(/[\r\n"\\]/g, "_");
          return new Response(new Uint8Array(file.bytes), {
            headers: {
              "cache-control": "no-store, private",
              "content-type": "application/octet-stream",
              "content-disposition": `attachment; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(safeName)}`,
              "content-length": String(file.bytes.length),
              "x-content-type-options": "nosniff",
            },
          });
        }),
    },
  },
});
