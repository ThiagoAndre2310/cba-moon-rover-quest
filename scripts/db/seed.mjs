import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { createLocalPool } from "./pool.mjs";

if (process.env.NODE_ENV !== "development") {
  throw new Error("Los datos de prueba solo se pueden cargar con NODE_ENV=development.");
}

const seedPath = fileURLToPath(new URL("../../server/db/seeds/development.sql", import.meta.url));
const sql = await readFile(seedPath, "utf8");
const pool = createLocalPool();

try {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(sql);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  console.log(
    "Datos locales cargados: dos ejemplos permanecen en borrador; las convocatorias confirmadas y el evento ficticio local de cine quedan disponibles.",
  );
} catch (error) {
  console.error(
    "No se pudieron cargar los datos de prueba:",
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
} finally {
  await pool.end();
}
