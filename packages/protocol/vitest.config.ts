import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/protocol',
    include: ['src/**/*.test.ts'],
  },
});
