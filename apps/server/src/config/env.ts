import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const LOG_LEVELS = ['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'] as const;

const envSchema = z.object({
  KILN_NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  KILN_LOG_LEVEL: z.enum(LOG_LEVELS).default('info'),
  KILN_SERVER_HOST: z.string().min(1).default('127.0.0.1'),
  KILN_SERVER_PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  KILN_WEB_ORIGIN: z.url().default('http://localhost:5173'),
  KILN_DATABASE_URL: z
    .string()
    .regex(/^postgres(ql)?:\/\//, 'must be a postgresql:// connection string'),
  KILN_REDIS_URL: z.string().regex(/^rediss?:\/\//, 'must be a redis:// connection string'),
});

export type Env = z.infer<typeof envSchema>;

/** Thrown for invalid configuration. The message names variables, never their values. */
export class EnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EnvError';
  }
}

export function parseEnv(source: Record<string, string | undefined> = process.env): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const lines = result.error.issues.map(
      (issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`,
    );
    throw new EnvError(`Invalid environment configuration:\n${lines.join('\n')}`);
  }
  return result.data;
}

let cached: Env | undefined;

/** Parsed process environment, validated once. */
export function getEnv(): Env {
  cached ??= parseEnv();
  return cached;
}

/** The repository-root .env file (four levels above this file). */
export const DEFAULT_ENV_FILE = fileURLToPath(new URL('../../../../.env', import.meta.url));

/**
 * Loads a .env file into process.env without overriding variables that are already set.
 * Returns false when the file does not exist.
 */
export function loadDotEnvFile(path: string = DEFAULT_ENV_FILE): boolean {
  try {
    process.loadEnvFile(path);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
    throw error;
  }
}
