import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import nextEnv from "@next/env";
import pg from "pg";
import bcrypt from "bcryptjs";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is required. Add it to .env.local before migrating.");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString });

try {
  const schema = await readFile(resolve("db/schema.sql"), "utf8");
  await pool.query(schema);

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (
    email &&
    passwordHash &&
    passwordHash !== "replace-with-a-bcrypt-hash"
  ) {
    await pool.query(
      `INSERT INTO admin_accounts (id, email, password_hash)
       VALUES (1, $1, $2)
       ON CONFLICT (id) DO UPDATE
       SET email = EXCLUDED.email,
           updated_at = NOW()`,
      [email, passwordHash],
    );
  } else if (
    email &&
    (!passwordHash || passwordHash === "replace-with-a-bcrypt-hash")
  ) {
    await pool.query(
      `INSERT INTO admin_accounts (id, email, password_hash)
       VALUES (1, $1, $2)
       ON CONFLICT (id) DO NOTHING`,
      [email, bcrypt.hashSync("ChangeMe123!", 12)],
    );
    console.warn(
      "Created the initial admin account with password 'ChangeMe123!'. Change it immediately from the Account section.",
    );
  }
  console.log("PostgreSQL schema is ready.");
} catch (error) {
  console.error("Database migration failed:", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
