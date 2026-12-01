import Fastify from 'fastify';
import { createLogger } from '@kiln/shared';
import { getEnv, loadDotEnvFile } from './config/env';

async function main(): Promise<void> {
  loadDotEnvFile();
  const env = getEnv();

  const logger = createLogger({
    name: 'kiln-server',
    level: env.KILN_LOG_LEVEL,
    pretty: env.KILN_NODE_ENV === 'development',
  });

  const app = Fastify({ loggerInstance: logger });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info({ signal }, 'shutting down');
    await app.close();
    process.exit(0);
  };
  process.once('SIGINT', () => void shutdown('SIGINT'));
  process.once('SIGTERM', () => void shutdown('SIGTERM'));

  await app.listen({ host: env.KILN_SERVER_HOST, port: env.KILN_SERVER_PORT });
}

main().catch((error: unknown) => {
  console.error('Failed to start Kiln server:', error instanceof Error ? error.message : error);
  process.exit(1);
});
