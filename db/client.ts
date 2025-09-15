import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const url = process.env.POSTGRES_URL as string;
if (!url) {
  // eslint-disable-next-line no-console
  console.warn('POSTGRES_URL is not set');
}

// Reuse connection across hot reloads in dev
const globalForDb = global as unknown as { __pg?: ReturnType<typeof postgres> };
const pg = globalForDb.__pg ?? postgres(`${url}?sslmode=require`);
if (process.env.NODE_ENV !== 'production') globalForDb.__pg = pg;

export const db = drizzle(pg, { schema });
export { schema };

