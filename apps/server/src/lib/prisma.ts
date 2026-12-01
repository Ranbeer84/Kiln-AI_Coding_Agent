import { PrismaPg } from '@prisma/adapter-pg';
import { getEnv } from '../config/env';
// Created by `pnpm db:generate` (gitignored).
import { PrismaClient } from '../generated/prisma/client';

let client: PrismaClient | undefined;

/** Shared Prisma client. PostgreSQL is the durable source of truth. */
export function getPrisma(): PrismaClient {
  client ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString: getEnv().KILN_DATABASE_URL }),
  });
  return client;
}

export async function closePrisma(): Promise<void> {
  if (client) {
    await client.$disconnect();
    client = undefined;
  }
}
