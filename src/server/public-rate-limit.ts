import { createHmac } from "node:crypto";

import { ApiError } from "./api";
import { withDbClient } from "./db";

const MAX_SUBMISSIONS_PER_HOUR = 20;
const HEADER_NAME_PATTERN = /^[a-z0-9-]{1,64}$/;
let lastCleanupAt = 0;

/** Uses only the IP header configured to be overwritten by the trusted reverse proxy. */
export async function enforcePublicSubmissionLimit(request: Request, routeKey: string) {
  const headerName = (process.env["PUBLIC_RATE_LIMIT_IP_HEADER"] ?? "x-real-ip").toLowerCase();
  if (!HEADER_NAME_PATTERN.test(headerName)) {
    throw new ApiError(503, "RATE_LIMIT_UNAVAILABLE", "El servicio no estÃ¡ disponible.");
  }

  const address = request.headers.get(headerName)?.trim() ||
    (process.env["NODE_ENV"] === "development" ? "127.0.0.1" : "");
  if (!address) {
    throw new ApiError(503, "RATE_LIMIT_UNAVAILABLE", "El servicio no estÃ¡ disponible.");
  }
  const secret = process.env["AUTH_RATE_LIMIT_SECRET"];
  if (!secret || secret.length < 32) {
    throw new ApiError(503, "RATE_LIMIT_UNAVAILABLE", "El servicio no estÃ¡ disponible.");
  }
  const clientDigest = createHmac("sha256", secret).update(address).digest("hex");

  const result = await withDbClient(async (client) => {
    const counter = await client.query<{ attempts: number }>(
      `INSERT INTO public_submission_rate_limits (route_key, client_digest, bucket_started_at, attempts)
       VALUES ($1, $2, date_trunc('hour', now()), 1)
       ON CONFLICT (route_key, client_digest, bucket_started_at)
       DO UPDATE SET attempts = public_submission_rate_limits.attempts + 1, updated_at = now()
       RETURNING attempts`,
      [routeKey, clientDigest],
    );
    const now = Date.now();
    if (now - lastCleanupAt > 60 * 60 * 1000) {
      lastCleanupAt = now;
      await client.query(
        "DELETE FROM public_submission_rate_limits WHERE bucket_started_at < date_trunc('hour', now()) - interval '48 hours'",
      );
    }
    return Number(counter.rows[0]?.attempts ?? 0);
  });

  if (result > MAX_SUBMISSIONS_PER_HOUR) {
    throw new ApiError(429, "RATE_LIMITED", "Se alcanzÃ³ el lÃ­mite de envÃ­os. Intenta mÃ¡s tarde.");
  }
}
