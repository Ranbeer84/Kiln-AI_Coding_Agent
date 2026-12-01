import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/context',
    include: ['src/**/*.test.ts'],
  },
});
