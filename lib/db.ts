import { Pool } from "pg";
import type { QueryResultRow } from "pg";

type GlobalWithPool = typeof globalThis & { shinexPool?: Pool };
const globalWithPool = globalThis as GlobalWithPool;

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("Database is not configured. Set DATABASE_URL and run npm run db:migrate.");
    this.name = "DatabaseNotConfiguredError";
  }
}

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export function getPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new DatabaseNotConfiguredError();

  if (!globalWithPool.shinexPool) {
    globalWithPool.shinexPool = new Pool({ connectionString, max: 10 });
  }
  return globalWithPool.shinexPool;
}

export function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  values: unknown[] = [],
) {
  return getPool().query<T>(text, values);
}
