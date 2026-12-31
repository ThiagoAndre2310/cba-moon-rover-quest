import "dotenv/config";

import pg from "pg";

const { Pool } = pg;

export function createLocalPool() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL no está configurada. Copia .env.example a .env primero.");
  }

  const url = new URL(databaseUrl);
  if (!["127.0.0.1", "localhost", "::1"].includes(url.hostname)) {
    throw new Error("Los comandos locales de base de datos solo se conectan a PostgreSQL local.");
  }

  return new Pool({
    connectionString: databaseUrl,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : false,
    application_name: "cba-nasa-herc-local-tools",
    max: 3,
    connectionTimeoutMillis: 5_000,
  });
}
