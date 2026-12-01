import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/llm',
    include: ['src/**/*.test.ts'],
  },
});
