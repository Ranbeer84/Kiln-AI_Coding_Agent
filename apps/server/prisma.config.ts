import { defineConfig } from 'prisma/config';

// Prisma 7 reads the connection string from this file, not from schema.prisma.
try {
  process.loadEnvFile(new URL('../../.env', import.meta.url));
} catch {
  // No .env yet: fall back to the local development default below.
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.KILN_DATABASE_URL ?? 'postgresql://kiln:kiln_dev_password@localhost:5432/kiln',
  },
});
