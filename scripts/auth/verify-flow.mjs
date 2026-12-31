import { createHmac, randomUUID } from "node:crypto";

import { hashPassword } from "../../server/auth/password.mjs";
import { createLocalPool } from "../db/pool.mjs";

const origin = process.argv[2];
if (!origin) {
  throw new Error("Uso: npm run auth:verify -- http://127.0.0.1:5197/cba-moon-rover-quest");
}
const base = new URL(origin);
const path = (suffix) =>
  new URL(suffix.replace(/^\/+/, ""), base.href.endsWith("/") ? base : `${base.href}/`);
const randomId = randomUUID();
const password = `${randomUUID()}aA9!`;
const testUsers = [
  {
    email: `auth-admin-${randomId}@local.invalid`,
    name: "Auth test administrator",
    role: "administrator",
  },
  {
    email: `auth-coordinator-${randomId}@local.invalid`,
    name: "Auth test coordinator",
    role: "coordinator",
  },
  { email: `auth-visitor-${randomId}@local.invalid`, name: "Auth test visitor", role: null },
];
const pool = createLocalPool();
const userIds = [];

function assert(condition, description) {
  if (!condition) throw new Error(`FAIL: ${description}`);
  console.log(`PASS: ${description}`);
}

function cookieFrom(response) {
  const cookie = response.headers.get("set-cookie");
  if (!cookie) throw new Error("La respuesta de login no incluyó cookie de sesión.");
  return cookie.split(";", 1)[0];
}

async function makeAccount(user) {
  const result = await pool.query(
    `INSERT INTO users (email, password_hash, display_name)
     VALUES ($1, $2, $3) RETURNING id`,
    [user.email, await hashPassword(password), user.name],
  );
  const id = result.rows[0].id;
  userIds.push(id);
  if (user.role) {
    await pool.query(
      `INSERT INTO user_roles (user_id, role_id)
       SELECT $1, id FROM roles WHERE key = $2`,
      [id, user.role],
    );
  }
  return { ...user, id };
}

async function login(user, suppliedPassword = password) {
  return fetch(path("/api/auth/login"), {
    method: "POST",
    headers: {
      origin: base.origin,
      "content-type": "application/json",
    },
    body: JSON.stringify({ email: user.email, password: suppliedPassword }),
    redirect: "manual",
  });
}

try {
  const admin = await makeAccount(testUsers[0]);
  const coordinator = await makeAccount(testUsers[1]);
  const visitor = await makeAccount(testUsers[2]);

  const anonymousAdmin = await fetch(path("/admin"), { redirect: "manual" });
  assert(
    anonymousAdmin.status >= 300 &&
      anonymousAdmin.status < 400 &&
      (anonymousAdmin.headers.get("location") ?? "").includes("/admin/login"),
    "un visitante se redirige fuera del panel",
  );
  const malformedSession = await fetch(path("/api/auth/session"), {
    headers: { cookie: "cba_admin_session=%" },
  });
  assert(malformedSession.status === 401, "una cookie malformada se rechaza como sesión inválida");

  const invalidOrigin = await fetch(path("/api/auth/login"), {
    method: "POST",
    headers: { origin: "https://invalid.example", "content-type": "application/json" },
    body: JSON.stringify({ email: admin.email, password }),
  });
  assert(invalidOrigin.status === 403, "se rechaza un intento de login cross-origin");
  const attemptedRoleAssignment = await fetch(path("/api/auth/login"), {
    method: "POST",
    headers: { origin: base.origin, "content-type": "application/json" },
    body: JSON.stringify({ email: admin.email, password, roles: ["administrator"] }),
  });
  assert(
    attemptedRoleAssignment.status === 400,
    "el login rechaza campos de rol enviados por el cliente",
  );

  const wrongPassword = await login(admin, `${password}-wrong`);
  assert(wrongPassword.status === 401, "una contraseña incorrecta no crea una sesión");

  const adminLogin = await login(admin);
  assert(adminLogin.status === 200, "el administrador inicia sesión correctamente");
  const adminCookie = cookieFrom(adminLogin);
  const adminSession = await fetch(path("/api/auth/session"), { headers: { cookie: adminCookie } });
  const adminSessionData = await adminSession.json();
  const adminIdentity = adminSessionData.data?.identity;
  assert(
    adminSession.status === 200 && adminSessionData.data?.authenticated,
    "la sesión administrativa persiste en PostgreSQL",
  );
  assert(
    adminIdentity.permissions.includes("users.manage"),
    "los permisos provienen del rol guardado en PostgreSQL",
  );

  const protectedPage = await fetch(path("/admin"), { headers: { cookie: adminCookie } });
  assert(protectedPage.status === 200, "una sesión autorizada puede abrir el panel");

  const coordinatorLogin = await login(coordinator);
  const coordinatorCookie = cookieFrom(coordinatorLogin);
  const coordinatorSession = await fetch(path("/api/auth/session"), {
    headers: { cookie: coordinatorCookie },
  });
  const coordinatorData = await coordinatorSession.json();
  assert(
    coordinatorSession.status === 200 && coordinatorData.data?.authenticated,
    "el coordinador accede a su sesión autorizada",
  );
  assert(
    !coordinatorData.data.identity.permissions.includes("users.manage"),
    "el coordinador no recibe permisos de administración de cuentas",
  );

  const visitorLogin = await login(visitor);
  assert(
    visitorLogin.status === 401,
    "una cuenta sin rol administrativo no puede iniciar sesión en el panel",
  );

  const logout = await fetch(path("/api/auth/logout"), {
    method: "POST",
    headers: { origin: base.origin, cookie: adminCookie },
  });
  assert(logout.status === 200, "el cierre de sesión revoca el token en PostgreSQL");
  const revokedSession = await fetch(path("/api/auth/session"), {
    headers: { cookie: adminCookie },
  });
  assert(revokedSession.status === 401, "una sesión revocada deja de autorizar solicitudes");
} finally {
  if (userIds.length) {
    const emailDigests = testUsers.map((user) =>
      createHmac("sha256", process.env["AUTH_RATE_LIMIT_SECRET"] ?? "")
        .update(user.email.toLowerCase())
        .digest("hex"),
    );
    await pool.query("DELETE FROM admin_logs WHERE entity_id = ANY($1::uuid[])", [userIds]);
    await pool.query("DELETE FROM admin_sessions WHERE user_id = ANY($1::uuid[])", [userIds]);
    await pool.query("DELETE FROM user_roles WHERE user_id = ANY($1::uuid[])", [userIds]);
    await pool.query("DELETE FROM users WHERE id = ANY($1::uuid[])", [userIds]);
    await pool.query("DELETE FROM auth_login_attempts WHERE email_digest = ANY($1::text[])", [
      emailDigests,
    ]);
  }
  await pool.end();
}
