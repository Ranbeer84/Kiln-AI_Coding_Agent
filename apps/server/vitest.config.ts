import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/server',
    include: ['src/**/*.test.ts'],
  },
});
