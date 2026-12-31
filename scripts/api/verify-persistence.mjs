import { randomUUID } from "node:crypto";

import { createLocalPool } from "../db/pool.mjs";

const [phase, origin, reference] = process.argv.slice(2);
if (!origin || !["create", "verify-clean"].includes(phase)) {
  throw new Error(
    "Uso: node scripts/api/verify-persistence.mjs create <origin> | verify-clean <origin> <public-reference>",
  );
}

const base = new URL(origin);
const basePath = base.href.endsWith("/") ? base : new URL(`${base.href}/`);
const apiUrl = new URL("api/registrations", basePath);
const pool = createLocalPool();

async function cleanupByReference(publicReference) {
  if (!publicReference) return;
  const registration = await pool.query(
    "SELECT id FROM registrations WHERE public_reference = $1",
    [publicReference],
  );
  const id = registration.rows[0]?.id;
  if (!id) return;
  await pool.query(
    "DELETE FROM participant_authorizations WHERE participant_id IN (SELECT id FROM participants WHERE registration_id = $1)",
    [id],
  );
  await pool.query("DELETE FROM participants WHERE registration_id = $1", [id]);
  await pool.query("DELETE FROM registration_contacts WHERE registration_id = $1", [id]);
  await pool.query("DELETE FROM registrations WHERE id = $1", [id]);
}

try {
  if (phase === "create") {
    const marker = randomUUID();
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { origin: base.origin, "content-type": "application/json" },
      body: JSON.stringify({
        eventSlug: "cientifico-por-un-dia-2027",
        activityType: "scientist_day",
        idempotencyKey: randomUUID(),
        privacyConsent: true,
        registrationKind: "individual",
        contact: {
          name: `Synthetic persistence check ${marker}`,
          email: `persistence-${marker}@example.invalid`,
        },
        participants: [
          {
            fullName: `Synthetic persistence participant ${marker}`,
            authorization: { status: "pending" },
          },
        ],
      }),
    });
    const payload = await response.json();
    if (!response.ok || !payload.data?.publicReference) {
      throw new Error(
        `No se pudo crear el fixture de persistencia: ${response.status} ${payload.error?.code ?? "unknown"}`,
      );
    }
    console.log(`CREATED_REFERENCE=${payload.data.publicReference}`);
  } else {
    if (!reference) throw new Error("Falta la referencia creada antes de reiniciar el servidor.");
    try {
      const persisted = await pool.query(
        `SELECT r.status, c.email, count(p.id)::int AS participant_count,
                bool_or(p.full_name LIKE 'Synthetic persistence participant %') AS synthetic_participant
         FROM registrations r
         JOIN registration_contacts c ON c.registration_id = r.id
         JOIN participants p ON p.registration_id = r.id
         WHERE r.public_reference = $1
         GROUP BY r.id, c.email`,
        [reference],
      );
      const row = persisted.rows[0];
      if (
        !row ||
        row.status !== "confirmed" ||
        row.participant_count !== 1 ||
        !row.synthetic_participant ||
        !row.email.endsWith("@example.invalid")
      ) {
        throw new Error("El registro sintético no persistió correctamente después del reinicio.");
      }
      console.log(
        "PASS: registro sintético y participante persisten después de reiniciar el servidor.",
      );
    } finally {
      await cleanupByReference(reference);
      console.log("CLEANUP: fixture sintético eliminado de PostgreSQL.");
    }
  }
} finally {
  await pool.end();
}
