import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/ui',
    include: ['src/**/*.test.ts'],
  },
});
