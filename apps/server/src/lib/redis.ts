import { Redis } from 'ioredis';
import { getEnv } from '../config/env';

export function createRedis(url: string): Redis {
  return new Redis(url, { lazyConnect: true, maxRetriesPerRequest: 3 });
}

let client: Redis | undefined;

/** Shared Redis client. Redis holds ephemeral coordination state only. */
export function getRedis(): Redis {
  client ??= createRedis(getEnv().KILN_REDIS_URL);
  return client;
}

export async function closeRedis(): Promise<void> {
  if (client) {
    await client.quit();
    client = undefined;
  }
}
