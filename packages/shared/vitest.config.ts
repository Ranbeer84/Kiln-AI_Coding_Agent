import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/shared',
    include: ['src/**/*.test.ts'],
  },
});
