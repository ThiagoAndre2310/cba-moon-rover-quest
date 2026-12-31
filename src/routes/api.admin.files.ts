import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import {
  ApiError,
  apiRoute,
  apiSuccess,
  requirePermission,
  requireSameOrigin,
} from "../server/api";
import {
  createPrivateFile,
  listPrivateFiles,
  MAX_PRIVATE_FILE_BYTES,
  PRIVATE_FILE_TYPES,
  type PrivateFileEntityType,
} from "../server/private-files";

const entitySchema = z.enum([
  "registration",
  "authorization",
  "school_request",
  "exhibitor_project",
]);
const maxMultipartBytes = MAX_PRIVATE_FILE_BYTES + 1024 * 1024;

function permissionFor(entityType: PrivateFileEntityType) {
  return entityType === "school_request" || entityType === "exhibitor_project"
    ? "requests.manage"
    : "registrations.manage";
}

async function readBoundedFormData(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > maxMultipartBytes) {
    throw new ApiError(413, "FILE_TOO_LARGE", "El archivo no puede superar los 10 MiB.");
  }
  if (!request.body)
    throw new ApiError(400, "INVALID_UPLOAD", "No se recibió el formulario de carga.");

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxMultipartBytes) {
        await reader.cancel();
        throw new ApiError(413, "FILE_TOO_LARGE", "El archivo no puede superar los 10 MiB.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)));
  const headers = new Headers(request.headers);
  headers.delete("transfer-encoding");
  headers.set("content-length", String(bytes.length));
  try {
    return await new Request(request.url, { method: "POST", headers, body: bytes }).formData();
  } catch {
    throw new ApiError(400, "INVALID_UPLOAD", "No se pudo leer el formulario de carga.");
  }
}

export const Route = createFileRoute("/api/admin/files")({
  server: {
    handlers: {
      GET: ({ request }) =>
        apiRoute(async () => {
          await requirePermission(request, "panel.access");
          const url = new URL(request.url);
          const entityType = entitySchema.parse(url.searchParams.get("entityType"));
          const entityId = z.uuid().parse(url.searchParams.get("entityId"));
          const identity = await requirePermission(request, permissionFor(entityType));
          return apiSuccess(await listPrivateFiles(entityType, entityId, identity));
        }),
      POST: ({ request }) =>
        apiRoute(async () => {
          requireSameOrigin(request);
          await requirePermission(request, "panel.access");
          if (
            !request.headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data")
          ) {
            throw new ApiError(415, "INVALID_UPLOAD", "La carga debe usar multipart/form-data.");
          }
          const form = await readBoundedFormData(request);
          const entityType = entitySchema.parse(form.get("entityType"));
          const entityId = z.uuid().parse(form.get("entityId"));
          const identity = await requirePermission(request, permissionFor(entityType));
          const uploaded = form.get("file");
          if (!(uploaded instanceof File)) {
            throw new ApiError(400, "FILE_REQUIRED", "Selecciona un documento.");
          }
          if (uploaded.size > MAX_PRIVATE_FILE_BYTES) {
            throw new ApiError(413, "FILE_TOO_LARGE", "El archivo no puede superar los 10 MiB.");
          }
          if (!PRIVATE_FILE_TYPES.includes(uploaded.type as (typeof PRIVATE_FILE_TYPES)[number])) {
            throw new ApiError(
              415,
              "UNSUPPORTED_FILE_TYPE",
              "Solo se admiten documentos PDF e imágenes PNG o JPEG.",
            );
          }
          const bytes = Buffer.from(await uploaded.arrayBuffer());
          const data = await createPrivateFile(
            {
              entityType,
              entityId,
              originalName: uploaded.name,
              mediaType: uploaded.type as (typeof PRIVATE_FILE_TYPES)[number],
              bytes,
            },
            identity,
          );
          return apiSuccess(data, 201);
        }),
    },
  },
});
