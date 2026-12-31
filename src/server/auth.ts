import "dotenv/config";

import { createHmac, createHash, randomBytes } from "node:crypto";
import { createServerOnlyFn } from "@tanstack/react-start";

import { withDbClient } from "./db";
import { hashPassword, verifyPassword } from "../../server/auth/password.mjs";

const SESSION_COOKIE = "cba_admin_session";
const SESSION_LIFETIME_SECONDS = 8 * 60 * 60;
const MAX_FAILED_LOGINS = 8;
const LOGIN_WINDOW_MINUTES = 15;

export type AdminIdentity = {
  id: string;
  email: string;
  displayName: string;
  roles: string[];
  permissions: string[];
};

export type LoginResult =
  | { ok: true; token: string; identity: AdminIdentity }
  | { ok: false; status: 401 | 429; message: string };

function getRateLimitSecret(): string {
  const secret = process.env["AUTH_RATE_LIMIT_SECRET"];
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_RATE_LIMIT_SECRET debe tener al menos 32 caracteres.");
  }
  return secret;
}

function digestEmail(email: string): string {
  return createHmac("sha256", getRateLimitSecret()).update(email).digest("hex");
}

function digestSession(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function readCookie(request: Request, name: string): string | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  for (const item of cookieHeader.split(";")) {
    const separator = item.indexOf("=");
    if (separator < 0 || item.slice(0, separator).trim() !== name) continue;
    try {
      return decodeURIComponent(item.slice(separator + 1).trim());
    } catch {
      return null;
    }
  }
  return null;
}

export function sessionCookie(token: string, secure: boolean): string {
  const secureAttribute = secure ? "; Secure" : "";
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=${SESSION_LIFETIME_SECONDS}; HttpOnly; SameSite=Strict${secureAttribute}`;
}

export function expiredSessionCookie(secure: boolean): string {
  const secureAttribute = secure ? "; Secure" : "";
  return `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict${secureAttribute}`;
}

async function findIdentity(sessionToken: string): Promise<AdminIdentity | null> {
  const tokenHash = digestSession(sessionToken);
  return withDbClient(async (client) => {
    const result = await client.query<{
      id: string;
      email: string;
      display_name: string;
      roles: string[] | null;
      permissions: string[] | null;
    }>(
      `SELECT u.id, u.email, u.display_name,
              array_agg(DISTINCT r.key) FILTER (WHERE r.key IS NOT NULL) AS roles,
              array_agg(DISTINCT p.key) FILTER (WHERE p.key IS NOT NULL) AS permissions,
              s.last_seen_at
       FROM admin_sessions s
       JOIN users u ON u.id = s.user_id
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN roles r ON r.id = ur.role_id
       LEFT JOIN role_permissions rp ON rp.role_id = r.id
       LEFT JOIN permissions p ON p.id = rp.permission_id
       WHERE s.token_hash = $1 AND s.revoked_at IS NULL AND s.expires_at > now() AND u.status = 'active'
       GROUP BY u.id, u.email, u.display_name, s.id, s.last_seen_at`,
      [tokenHash],
    );
    const row = result.rows[0];
    if (!row) return null;

    await client.query(
      "UPDATE admin_sessions SET last_seen_at = now() WHERE token_hash = $1 AND (last_seen_at IS NULL OR last_seen_at < now() - interval '5 minutes')",
      [tokenHash],
    );

    return {
      id: row.id,
      email: row.email,
      displayName: row.display_name,
      roles: row.roles ?? [],
      permissions: row.permissions ?? [],
    };
  });
}

export const getAdminSession = createServerOnlyFn(
  async (request: Request): Promise<AdminIdentity | null> => {
    const token = readCookie(request, SESSION_COOKIE);
    if (!token || token.length > 128) return null;
    return findIdentity(token);
  },
);

export const getCurrentAdmin = createServerOnlyFn(async (): Promise<AdminIdentity | null> => {
  const { getRequest } = await import("@tanstack/react-start/server");
  return getAdminSession(getRequest());
});

export const loginAdmin = createServerOnlyFn(
  async (emailInput: string, password: string): Promise<LoginResult> => {
    const email = emailInput.trim().toLowerCase();
    const emailDigest = digestEmail(email);

    return withDbClient(async (client) => {
      const attempts = await client.query<{ count: string }>(
        `SELECT count(*)::text AS count FROM auth_login_attempts
         WHERE email_digest = $1 AND succeeded = false
           AND attempted_at > now() - ($2::int * interval '1 minute')`,
        [emailDigest, LOGIN_WINDOW_MINUTES],
      );
      if (Number(attempts.rows[0]?.count ?? 0) >= MAX_FAILED_LOGINS) {
        return {
          ok: false,
          status: 429,
          message: "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
        };
      }

      const userResult = await client.query<{
        id: string;
        email: string;
        display_name: string;
        password_hash: string;
        status: string;
      }>(
        "SELECT id, email, display_name, password_hash, status FROM users WHERE lower(email) = $1 LIMIT 1",
        [email],
      );
      const user = userResult.rows[0];
      const validPassword = await verifyPassword(password, user?.password_hash);
      const identityResult = user
        ? await client.query<{ roles: string[]; permissions: string[] }>(
            `SELECT
               array_agg(DISTINCT r.key) FILTER (WHERE r.key IS NOT NULL) AS roles,
               array_agg(DISTINCT p.key) FILTER (WHERE p.key IS NOT NULL) AS permissions
             FROM user_roles ur
             JOIN roles r ON r.id = ur.role_id
             LEFT JOIN role_permissions rp ON rp.role_id = r.id
             LEFT JOIN permissions p ON p.id = rp.permission_id
             WHERE ur.user_id = $1`,
            [user.id],
          )
        : null;
      const roleRow = identityResult?.rows[0];
      const roles = roleRow?.roles ?? [];
      const permissions = roleRow?.permissions ?? [];
      const authenticated = Boolean(
        user && user.status === "active" && validPassword && permissions.includes("panel.access"),
      );

      await client.query(
        "INSERT INTO auth_login_attempts (email_digest, succeeded) VALUES ($1, $2)",
        [emailDigest, authenticated],
      );
      await client.query(
        "DELETE FROM auth_login_attempts WHERE attempted_at < now() - interval '1 day'",
      );

      if (!authenticated || !user) {
        return { ok: false, status: 401, message: "Correo o contraseña incorrectos." };
      }

      const token = randomBytes(32).toString("base64url");
      await client.query("BEGIN");
      try {
        await client.query("UPDATE users SET last_login_at = now() WHERE id = $1", [user.id]);
        await client.query(
          `INSERT INTO admin_sessions (user_id, token_hash, expires_at)
           VALUES ($1, $2, now() + ($3::int * interval '1 second'))`,
          [user.id, digestSession(token), SESSION_LIFETIME_SECONDS],
        );
        await client.query(
          "DELETE FROM auth_login_attempts WHERE email_digest = $1 AND succeeded = false",
          [emailDigest],
        );
        await client.query(
          `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id)
         VALUES ($1, 'login_succeeded', 'authentication', $1)`,
          [user.id],
        );
        await client.query("COMMIT");
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }

      return {
        ok: true,
        token,
        identity: {
          id: user.id,
          email: user.email,
          displayName: user.display_name,
          roles,
          permissions,
        },
      };
    });
  },
);

export const logoutAdmin = createServerOnlyFn(async (request: Request): Promise<void> => {
  const token = readCookie(request, SESSION_COOKIE);
  if (!token || token.length > 128) return;
  await withDbClient(async (client) => {
    const revoked = await client.query<{ user_id: string }>(
      "UPDATE admin_sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL RETURNING user_id",
      [digestSession(token)],
    );
    const userId = revoked.rows[0]?.user_id;
    if (userId) {
      await client.query(
        `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id)
         VALUES ($1, 'logout_succeeded', 'authentication', $1)`,
        [userId],
      );
    }
  });
});

export const hasPermission = (identity: AdminIdentity | null, permission: string): boolean =>
  identity?.permissions.includes(permission) ?? false;

export { SESSION_LIFETIME_SECONDS };
