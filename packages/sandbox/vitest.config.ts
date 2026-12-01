import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/sandbox',
    include: ['src/**/*.test.ts'],
  },
});
