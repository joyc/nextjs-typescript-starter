import fs from 'node:fs/promises';
import path from 'node:path';
import postgres from 'postgres';

async function loadEnv() {
  if (process.env.POSTGRES_URL) return;
  try {
    const envPath = path.join(process.cwd(), '.env');
    const raw = await fs.readFile(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
      if (!m) continue;
      const key = m[1];
      let val = m[2].replace(/^"|"$/g, '');
      if (!(key in process.env)) process.env[key] = val;
    }
  } catch {}
}

function withSSL(url) {
  if (!url) throw new Error('POSTGRES_URL is not set');
  return url.includes('?') ? `${url}&sslmode=require` : `${url}?sslmode=require`;
}

async function main() {
  await loadEnv();
  const url = withSSL(process.env.POSTGRES_URL);
  const sql = postgres(url, { max: 1 });
  try {
    const file = path.join(process.cwd(), 'migrations', '001_user_progress_and_events_down.sql');
    const ddl = await fs.readFile(file, 'utf8');
    await sql.unsafe(ddl);
    console.log('Migration DOWN applied successfully.');
  } finally {
    await sql.end({ timeout: 5 });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
