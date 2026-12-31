import { hashPassword } from "../../server/auth/password.mjs";
import { createLocalPool } from "../db/pool.mjs";

function readHidden(prompt) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    throw new Error(
      "Ejecuta este comando desde una terminal interactiva para ingresar la contraseña de forma oculta.",
    );
  }

  return new Promise((resolve, reject) => {
    let value = "";
    process.stdout.write(prompt);
    process.stdin.setRawMode(true);
    process.stdin.setEncoding("utf8");
    process.stdin.resume();

    const cleanup = () => {
      process.stdin.off("data", onData);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdout.write("\n");
    };

    const onData = (chunk) => {
      for (const character of chunk) {
        if (character === "\u0003") {
          cleanup();
          reject(new Error("Operación cancelada."));
          return;
        }
        if (character === "\r" || character === "\n") {
          cleanup();
          resolve(value);
          return;
        }
        if (character === "\u007f" || character === "\b") {
          value = value.slice(0, -1);
          continue;
        }
        if (character >= " ") value += character;
      }
    };

    process.stdin.on("data", onData);
  });
}

const email = process.argv[2]?.trim().toLowerCase();
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error("Uso: npm run auth:bootstrap -- correo@dominio.com");
}

const password = await readHidden("Contraseña inicial (mínimo 12 caracteres): ");
if (password.length < 12 || password.length > 128) {
  throw new Error("La contraseña debe tener entre 12 y 128 caracteres.");
}
const confirmation = await readHidden("Repite la contraseña: ");
if (password !== confirmation) throw new Error("Las contraseñas no coinciden.");

const passwordHash = await hashPassword(password);
const pool = createLocalPool();
try {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const administratorCount = await client.query(
      `SELECT count(*)::text AS count FROM user_roles ur
       JOIN roles r ON r.id = ur.role_id WHERE r.key = 'administrator'`,
    );
    if (Number(administratorCount.rows[0]?.count ?? 0) > 0) {
      throw new Error(
        "Ya existe una cuenta administradora. El bootstrap inicial no crea administradores adicionales.",
      );
    }

    const role = await client.query("SELECT id FROM roles WHERE key = 'administrator'");
    if (!role.rows[0]) throw new Error("No existen roles. Ejecuta primero npm run db:migrate.");

    const user = await client.query(
      `INSERT INTO users (email, password_hash, display_name)
       VALUES ($1, $2, $3) RETURNING id`,
      [email, passwordHash, email.split("@")[0]],
    );
    await client.query("INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2)", [
      user.rows[0].id,
      role.rows[0].id,
    ]);
    await client.query("COMMIT");
    console.log("Cuenta administradora inicial creada. Ya puedes iniciar sesión en /admin/login.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
