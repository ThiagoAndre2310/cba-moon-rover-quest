import "dotenv/config";

import { createServerOnlyFn } from "@tanstack/react-start";
import { Pool, type PoolClient } from "pg";

let pool: Pool | undefined;

export class DatabaseUnavailableError extends Error {
  constructor(options?: ErrorOptions) {
    super("La base de datos no está disponible. Intenta nuevamente.", options);
    this.name = "DatabaseUnavailableError";
  }
}

function getDatabaseUrl(): string {
  const databaseUrl = process.env["DATABASE_URL"];
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL no está configurada. Copia .env.example a .env y configura la conexión local.",
    );
  }

  return databaseUrl;
}

export const getDbPool = createServerOnlyFn(() => {
  if (pool) return pool;

  pool = new Pool({
    connectionString: getDatabaseUrl(),
    ssl: process.env["DATABASE_SSL"] === "true" ? { rejectUnauthorized: true } : false,
    application_name: "cba-nasa-herc",
    max: 10,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 30_000,
  });

  pool.on("error", (error) => {
    console.error("Error inesperado en una conexión PostgreSQL inactiva", error);
  });

  return pool;
});

export const withDbClient = createServerOnlyFn(
  async <T>(callback: (client: PoolClient) => Promise<T>): Promise<T> => {
    let client: PoolClient;
    try {
      client = await getDbPool().connect();
    } catch (error) {
      console.error("No se pudo conectar con PostgreSQL", error);
      throw new DatabaseUnavailableError({ cause: error });
    }

    try {
      return await callback(client);
    } finally {
      client.release();
    }
  },
);

export const closeDbPool = createServerOnlyFn(async () => {
  if (!pool) return;
  const currentPool = pool;
  pool = undefined;
  await currentPool.end();
});
