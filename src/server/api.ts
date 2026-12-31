import { randomUUID } from "node:crypto";
import { ZodError, type ZodType } from "zod";

import { getAdminSession, hasPermission } from "./auth";
import { DatabaseUnavailableError, withDbClient } from "./db";
import type { PoolClient } from "pg";

const MAX_JSON_BYTES = 256 * 1024;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function apiSuccess<T>(data: T, status = 200, headers?: HeadersInit): Response {
  return Response.json(
    { data },
    {
      status,
      headers: { "cache-control": "no-store", ...Object.fromEntries(new Headers(headers)) },
    },
  );
}

export async function apiRoute(handler: () => Promise<Response>): Promise<Response> {
  try {
    return await handler();
  } catch (error) {
    const requestId = randomUUID();
    let apiError: ApiError;

    if (error instanceof ApiError) {
      apiError = error;
    } else if (error instanceof ZodError) {
      apiError = new ApiError(
        400,
        "VALIDATION_ERROR",
        "Revisa los campos enviados.",
        error.issues.map((issue) => ({ field: issue.path.join("."), code: issue.code })),
      );
    } else if (error instanceof DatabaseUnavailableError) {
      apiError = new ApiError(
        503,
        "DATABASE_UNAVAILABLE",
        "El servicio no está disponible. Intenta más tarde.",
      );
    } else if (typeof error === "object" && error !== null && "code" in error) {
      const databaseCode = String(error.code);
      if (databaseCode === "23505") {
        apiError = new ApiError(409, "DUPLICATE_REQUEST", "La solicitud ya fue procesada.");
      } else if (databaseCode === "23503" || databaseCode === "23514") {
        apiError = new ApiError(
          400,
          "INVALID_REFERENCE",
          "Uno de los valores enviados no es válido.",
        );
      } else if (["ECONNREFUSED", "ETIMEDOUT", "57P03", "08000"].includes(databaseCode)) {
        apiError = new ApiError(
          503,
          "DATABASE_UNAVAILABLE",
          "El servicio no está disponible. Intenta más tarde.",
        );
      } else {
        apiError = new ApiError(500, "INTERNAL_ERROR", "Ocurrió un error inesperado.");
      }
    } else {
      apiError = new ApiError(500, "INTERNAL_ERROR", "Ocurrió un error inesperado.");
    }

    if (apiError.status >= 500) {
      const errorType = error instanceof Error ? error.name : typeof error;
      const errorCode =
        typeof error === "object" && error !== null && "code" in error
          ? String(error.code)
          : "none";
      console.error(`API failure ${requestId}: ${errorType} (${errorCode})`);
    }

    return Response.json(
      {
        error: {
          code: apiError.code,
          message: apiError.message,
          ...(apiError.details === undefined ? {} : { details: apiError.details }),
          requestId,
        },
      },
      { status: apiError.status, headers: { "cache-control": "no-store" } },
    );
  }
}

export async function parseJson<T>(request: Request, schema: ZodType<T>): Promise<T> {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_JSON_BYTES)
    throw new ApiError(413, "PAYLOAD_TOO_LARGE", "La solicitud es demasiado grande.");

  let text: string;
  try {
    text = await request.text();
  } catch {
    throw new ApiError(400, "INVALID_JSON", "No se pudo leer la solicitud.");
  }
  if (new TextEncoder().encode(text).byteLength > MAX_JSON_BYTES) {
    throw new ApiError(413, "PAYLOAD_TOO_LARGE", "La solicitud es demasiado grande.");
  }

  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new ApiError(400, "INVALID_JSON", "El cuerpo debe contener JSON válido.");
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) throw parsed.error;
  return parsed.data;
}

export function requireSameOrigin(request: Request): void {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    throw new ApiError(403, "ORIGIN_NOT_ALLOWED", "Solicitud no permitida.");
  }
}

export async function requirePermission(request: Request, permission: string) {
  const identity = await getAdminSession(request);
  if (!identity) throw new ApiError(401, "UNAUTHENTICATED", "Inicia sesión para continuar.");
  if (!hasPermission(identity, permission)) {
    throw new ApiError(403, "FORBIDDEN", "No tienes permiso para realizar esta operación.");
  }
  return identity;
}

export function parsePage(searchParams: URLSearchParams): {
  page: number;
  pageSize: number;
  offset: number;
} {
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "25");
  if (!Number.isInteger(page) || page < 1 || page > 10_000) {
    throw new ApiError(400, "VALIDATION_ERROR", "El número de página no es válido.");
  }
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    throw new ApiError(400, "VALIDATION_ERROR", "pageSize debe estar entre 1 y 100.");
  }
  return { page, pageSize, offset: (page - 1) * pageSize };
}

export async function withTransaction<T>(callback: (client: PoolClient) => Promise<T>): Promise<T> {
  return withDbClient(async (client) => {
    await client.query("BEGIN");
    try {
      const result = await callback(client);
      await client.query("COMMIT");
      return result;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  });
}
