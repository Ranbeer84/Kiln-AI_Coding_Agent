import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/workspace',
    include: ['src/**/*.test.ts'],
  },
});
