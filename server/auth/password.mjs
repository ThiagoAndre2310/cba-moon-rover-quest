import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const KEY_LENGTH = 64;
const COST = 32_768;
const BLOCK_SIZE = 8;
const PARALLELIZATION = 1;
const MAX_MEMORY = 64 * 1024 * 1024;

async function derive(
  password,
  salt,
  cost = COST,
  blockSize = BLOCK_SIZE,
  parallelization = PARALLELIZATION,
) {
  return scrypt(password, salt, KEY_LENGTH, {
    N: cost,
    r: blockSize,
    p: parallelization,
    maxmem: MAX_MEMORY,
  });
}

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return `scrypt$${COST}$${BLOCK_SIZE}$${PARALLELIZATION}$${salt.toString("hex")}$${key.toString("hex")}`;
}

export async function verifyPassword(password, encodedHash) {
  const parts = typeof encodedHash === "string" ? encodedHash.split("$") : [];
  const validFormat =
    parts.length === 6 &&
    parts[0] === "scrypt" &&
    Number(parts[1]) === COST &&
    Number(parts[2]) === BLOCK_SIZE &&
    Number(parts[3]) === PARALLELIZATION &&
    /^[a-f0-9]{32}$/i.test(parts[4] ?? "") &&
    /^[a-f0-9]{128}$/i.test(parts[5] ?? "");

  const salt = validFormat ? Buffer.from(parts[4], "hex") : Buffer.alloc(16, 0xa5);
  const expected = validFormat ? Buffer.from(parts[5], "hex") : Buffer.alloc(KEY_LENGTH);
  const actual = await derive(password, salt);
  return validFormat && timingSafeEqual(actual, expected);
}
