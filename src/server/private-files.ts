import "dotenv/config";

import { createHash, randomUUID } from "node:crypto";
import { chmod, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { ApiError, withTransaction } from "./api";
import type { AdminIdentity } from "./auth";

export const MAX_PRIVATE_FILE_BYTES = 10 * 1024 * 1024;
export const PRIVATE_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"] as const;
export type PrivateFileEntityType =
  "registration" | "authorization" | "school_request" | "exhibitor_project";

type PrivateFileInput = {
  entityType: PrivateFileEntityType;
  entityId: string;
  originalName: string;
  bytes: Buffer;
  mediaType: (typeof PRIVATE_FILE_TYPES)[number];
};

function storageDirectory() {
  const configured = process.env["PRIVATE_FILE_STORAGE_DIR"];
  const directory = configured
    ? path.resolve(configured)
    : path.join(tmpdir(), "cba-nasa-herc-private-files");
  const publicRoot = path.resolve(process.cwd(), "public");
  const relativeToPublic = path.relative(publicRoot, directory);
  if (
    relativeToPublic === "" ||
    (!relativeToPublic.startsWith("..") && !path.isAbsolute(relativeToPublic))
  ) {
    throw new ApiError(
      500,
      "INSECURE_FILE_STORAGE",
      "El almacenamiento privado no puede estar dentro de public/.",
    );
  }
  return directory;
}

function entityColumn(entityType: PrivateFileEntityType) {
  const columns: Record<PrivateFileEntityType, string> = {
    registration: "registration_id",
    authorization: "authorization_id",
    school_request: "school_talk_request_id",
    exhibitor_project: "exhibitor_project_id",
  };
  return columns[entityType];
}

function cleanOriginalName(name: string) {
  const normalized = [...path.basename(name)]
    .filter((character) => {
      const code = character.charCodeAt(0);
      return code >= 32 && code !== 127;
    })
    .join("")
    .trim();
  return normalized.slice(0, 180) || "documento";
}

export function detectPrivateFileType(bytes: Buffer): (typeof PRIVATE_FILE_TYPES)[number] | null {
  if (bytes.subarray(0, 5).toString("ascii") === "%PDF-") return "application/pdf";
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])))
    return "image/png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  return null;
}

export async function createPrivateFile(input: PrivateFileInput, identity: AdminIdentity) {
  if (input.bytes.length === 0) throw new ApiError(400, "EMPTY_FILE", "El archivo está vacío.");
  if (input.bytes.length > MAX_PRIVATE_FILE_BYTES) {
    throw new ApiError(413, "FILE_TOO_LARGE", "El archivo no puede superar los 10 MiB.");
  }
  const detectedType = detectPrivateFileType(input.bytes);
  if (!detectedType || detectedType !== input.mediaType) {
    throw new ApiError(
      415,
      "UNSUPPORTED_FILE_TYPE",
      "Solo se admiten documentos PDF e imágenes PNG o JPEG válidos.",
    );
  }

  const id = randomUUID();
  const storageKey = `${randomUUID()}.private`;
  const directory = storageDirectory();
  const filePath = path.join(directory, storageKey);
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await chmod(directory, 0o700);
  try {
    await writeFile(filePath, input.bytes, { flag: "wx", mode: 0o600 });
    await chmod(filePath, 0o600);
  } catch (error) {
    await rm(filePath, { force: true });
    throw error;
  }

  try {
    return await withTransaction(async (client) => {
      const column = entityColumn(input.entityType);
      const targetTable: Record<PrivateFileEntityType, string> = {
        registration: "registrations",
        authorization: "participant_authorizations",
        school_request: "school_talk_requests",
        exhibitor_project: "exhibitor_projects",
      };
      const target = await client.query(
        `SELECT id FROM ${targetTable[input.entityType]} WHERE id = $1`,
        [input.entityId],
      );
      if (!target.rowCount)
        throw new ApiError(404, "RECORD_NOT_FOUND", "No se encontró el registro asociado.");
      const result = await client.query(
        `INSERT INTO private_files
           (id, ${column}, storage_key, original_name, media_type, size_bytes, checksum, uploaded_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING id, original_name, media_type, size_bytes::int AS size_bytes, created_at`,
        [
          id,
          input.entityId,
          storageKey,
          cleanOriginalName(input.originalName),
          detectedType,
          input.bytes.length,
          createHash("sha256").update(input.bytes).digest("hex"),
          identity.id,
        ],
      );
      await client.query(
        `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id, metadata)
         VALUES ($1, 'private_file_uploaded', 'private_files', $2, jsonb_build_object('entity_type', $3::text, 'media_type', $4::text, 'size_bytes', $5::int))`,
        [identity.id, id, input.entityType, detectedType, input.bytes.length],
      );
      return result.rows[0];
    });
  } catch (error) {
    await rm(filePath, { force: true });
    throw error;
  }
}

export async function listPrivateFiles(
  entityType: PrivateFileEntityType,
  entityId: string,
  identity: AdminIdentity,
) {
  const column = entityColumn(entityType);
  return withTransaction(async (client) => {
    const rows = await client.query(
      `SELECT id, original_name, media_type, size_bytes::int AS size_bytes, created_at
       FROM private_files WHERE ${column} = $1 AND status = 'active' ORDER BY created_at DESC`,
      [entityId],
    );
    await client.query(
      `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id, metadata)
       VALUES ($1, 'private_file_list_viewed', 'private_files', $2, jsonb_build_object('entity_type', $3::text))`,
      [identity.id, entityId, entityType],
    );
    return rows.rows;
  });
}

export async function readPrivateFile(id: string, identity: AdminIdentity) {
  const record = await withTransaction(async (client) => {
    const result = await client.query<{
      id: string;
      storage_key: string;
      original_name: string | null;
      media_type: string;
      checksum: string | null;
      size_bytes: string;
      registration_id: string | null;
      authorization_id: string | null;
      school_talk_request_id: string | null;
      exhibitor_project_id: string | null;
    }>(
      `SELECT id, storage_key, original_name, media_type, size_bytes, checksum, registration_id,
              authorization_id, school_talk_request_id, exhibitor_project_id
       FROM private_files WHERE id = $1 AND status = 'active'`,
      [id],
    );
    const row = result.rows[0];
    if (!row) throw new ApiError(404, "FILE_NOT_FOUND", "No se encontró el documento.");
    await client.query(
      `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id, metadata)
       VALUES ($1, 'private_file_downloaded', 'private_files', $2, '{}'::jsonb)`,
      [identity.id, id],
    );
    return row;
  });
  const bytes = await readFile(path.join(storageDirectory(), record.storage_key)).catch(() => {
    throw new ApiError(503, "FILE_STORAGE_UNAVAILABLE", "No se pudo leer el documento privado.");
  });
  if (
    bytes.length !== Number(record.size_bytes) ||
    createHash("sha256").update(bytes).digest("hex") !== record.checksum
  ) {
    throw new ApiError(
      503,
      "FILE_INTEGRITY_ERROR",
      "El documento privado no superó la verificación de integridad.",
    );
  }
  return { ...record, bytes };
}

export async function privateFilePermission(id: string) {
  return withTransaction(async (client) => {
    const result = await client.query<{
      school_talk_request_id: string | null;
      exhibitor_project_id: string | null;
    }>(
      `SELECT school_talk_request_id, exhibitor_project_id
       FROM private_files WHERE id = $1 AND status = 'active'`,
      [id],
    );
    const row = result.rows[0];
    if (!row) throw new ApiError(404, "FILE_NOT_FOUND", "No se encontró el documento.");
    return row.school_talk_request_id || row.exhibitor_project_id
      ? "requests.manage"
      : "registrations.manage";
  });
}
