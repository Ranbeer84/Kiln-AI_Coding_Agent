import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/tools',
    include: ['src/**/*.test.ts'],
  },
});
