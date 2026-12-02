import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import nextEnv from "@next/env";
import pg from "pg";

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
  console.log("PostgreSQL schema is ready.");
} catch (error) {
  console.error("Database migration failed:", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
