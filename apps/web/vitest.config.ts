import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/web',
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
