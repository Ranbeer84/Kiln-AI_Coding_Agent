import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/agent',
    include: ['src/**/*.test.ts'],
  },
});
