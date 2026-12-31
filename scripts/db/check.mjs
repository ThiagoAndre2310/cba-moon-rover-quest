import { createLocalPool } from "./pool.mjs";

const pool = createLocalPool();
const expectedTables = [
  "users",
  "roles",
  "permissions",
  "user_roles",
  "role_permissions",
  "admin_sessions",
  "auth_login_attempts",
  "schools",
  "events",
  "registrations",
  "registration_contacts",
  "participants",
  "participant_authorizations",
  "school_talk_requests",
  "school_talk_date_preferences",
  "exhibitor_projects",
  "exhibitor_team_members",
  "private_files",
  "admin_logs",
];

try {
  const connection = await pool.query(
    "SELECT current_database() AS database_name, current_user AS database_user",
  );
  const tables = await pool.query(
    `SELECT table_name FROM information_schema.tables
     WHERE table_schema = 'public' AND table_type = 'BASE TABLE'`,
  );
  const tableNames = new Set(tables.rows.map((row) => row.table_name));
  const missingTables = expectedTables.filter((table) => !tableNames.has(table));
  if (missingTables.length) throw new Error(`Faltan tablas: ${missingTables.join(", ")}`);

  const seeds = await pool.query(
    "SELECT count(*)::int AS count FROM events WHERE slug LIKE 'local-prueba-%' AND publication_status = 'draft'",
  );
  console.log(
    `Conexión PostgreSQL correcta: ${connection.rows[0].database_name} (${connection.rows[0].database_user}).`,
  );
  console.log(`Tablas del esquema: ${expectedTables.length} encontradas.`);
  console.log(`Eventos de prueba persistentes en borrador: ${seeds.rows[0].count}.`);
} catch (error) {
  console.error("No se pudo verificar PostgreSQL:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
