import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@kiln/verification',
    include: ['src/**/*.test.ts'],
  },
});
