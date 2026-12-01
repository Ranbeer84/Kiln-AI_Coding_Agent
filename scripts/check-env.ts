import { EnvError, loadDotEnvFile, parseEnv } from '../apps/server/src/config/env';

/** Hides credentials in a connection string: postgresql://user:***@host:port/db */
function redactUrl(value: string): string {
  try {
    const url = new URL(value);
    if (url.password) url.password = '***';
    return url.toString();
  } catch {
    return '(unparseable)';
  }
}

const loaded = loadDotEnvFile();
console.log(loaded ? 'Loaded .env' : 'No .env file found; using the process environment only');

try {
  const env = parseEnv();
  console.log('Environment OK');
  console.log(`  KILN_NODE_ENV     ${env.KILN_NODE_ENV}`);
  console.log(`  KILN_LOG_LEVEL    ${env.KILN_LOG_LEVEL}`);
  console.log(`  server            ${env.KILN_SERVER_HOST}:${env.KILN_SERVER_PORT}`);
  console.log(`  KILN_WEB_ORIGIN   ${env.KILN_WEB_ORIGIN}`);
  console.log(`  KILN_DATABASE_URL ${redactUrl(env.KILN_DATABASE_URL)}`);
  console.log(`  KILN_REDIS_URL    ${redactUrl(env.KILN_REDIS_URL)}`);
} catch (error) {
  if (error instanceof EnvError) {
    console.error(error.message);
    console.error('Copy .env.example to .env and fix the values above.');
    process.exit(1);
  }
  throw error;
}
