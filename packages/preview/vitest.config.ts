import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/preview',
    include: ['src/**/*.test.ts'],
  },
});
