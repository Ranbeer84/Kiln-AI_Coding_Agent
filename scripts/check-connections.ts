import { createRequire } from 'node:module';
import { loadDotEnvFile, parseEnv } from '../apps/server/src/config/env';
import { createRedis } from '../apps/server/src/lib/redis';

type Status = 'PASS' | 'FAIL' | 'SKIP';
const results: { name: string; status: Status; detail: string }[] = [];

function record(name: string, status: Status, detail: string): void {
  results.push({ name, status, detail });
  console.log(`${status.padEnd(4)}  ${name.padEnd(12)} ${detail}`);
}

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

loadDotEnvFile();
const env = parseEnv();

// PostgreSQL: the same `pg` driver the Prisma adapter uses, resolved from apps/server.
interface PgPool {
  query(sql: string): Promise<{ rows: Record<string, unknown>[] }>;
  end(): Promise<void>;
}
const serverRequire = createRequire(new URL('../apps/server/package.json', import.meta.url));
const { Pool } = serverRequire('pg') as {
  Pool: new (config: { connectionString: string; connectionTimeoutMillis: number }) => PgPool;
};
const pool = new Pool({ connectionString: env.KILN_DATABASE_URL, connectionTimeoutMillis: 3000 });
try {
  const { rows } = await pool.query('SELECT current_database() AS db, version() AS version');
  record('PostgreSQL', 'PASS', `database "${String(rows[0]?.db)}"`);
} catch (error) {
  record('PostgreSQL', 'FAIL', message(error));
} finally {
  await pool.end();
}

// Redis
const redis = createRedis(env.KILN_REDIS_URL);
let redisError: unknown;
redis.on('error', (error: unknown) => {
  redisError = error;
});
try {
  await redis.connect();
  const reply = await redis.ping();
  record('Redis', reply === 'PONG' ? 'PASS' : 'FAIL', `PING -> ${reply}`);
} catch (error) {
  record('Redis', 'FAIL', message(redisError ?? error));
} finally {
  redis.disconnect();
}

// Prisma client: needs `pnpm db:generate` first.
try {
  const { getPrisma, closePrisma } = await import('../apps/server/src/lib/prisma');
  try {
    await getPrisma().$queryRaw`SELECT 1`;
    record('Prisma', 'PASS', 'SELECT 1 through the Prisma client');
  } finally {
    await closePrisma();
  }
} catch (error) {
  const text = message(error);
  if (/generated\/prisma|Cannot find module|Failed to load url/i.test(text)) {
    record('Prisma', 'SKIP', 'client not generated yet: run `pnpm db:generate`');
  } else {
    record('Prisma', 'FAIL', text);
  }
}

if (results.some((result) => result.status === 'FAIL')) {
  process.exit(1);
}
