import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { createLocalPool } from "./pool.mjs";

if (process.env.NODE_ENV !== "development") {
  throw new Error("Las migraciones locales requieren NODE_ENV=development.");
}

const migrationDirectory = fileURLToPath(new URL("../../server/db/migrations/", import.meta.url));
const files = (await readdir(migrationDirectory))
  .filter((file) => file.endsWith(".sql"))
  .sort((left, right) => left.localeCompare(right));
const pool = createLocalPool();

try {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name TEXT PRIMARY KEY,
      checksum TEXT NOT NULL,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);

  for (const file of files) {
    const migration = await readFile(path.join(migrationDirectory, file), "utf8");
    const checksum = createHash("sha256").update(migration).digest("hex");
    const existing = await pool.query("SELECT checksum FROM schema_migrations WHERE name = $1", [
      file,
    ]);

    if (existing.rowCount) {
      if (existing.rows[0].checksum !== checksum) {
        throw new Error(
          `La migración aplicada ${file} cambió. Crea una nueva migración en lugar de editarla.`,
        );
      }
      console.log(`Ya aplicada: ${file}`);
      continue;
    }

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(migration);
      await client.query("INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)", [
        file,
        checksum,
      ]);
      await client.query("COMMIT");
      console.log(`Aplicada: ${file}`);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
} catch (error) {
  console.error(
    "No se pudieron aplicar las migraciones locales:",
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
} finally {
  await pool.end();
}
