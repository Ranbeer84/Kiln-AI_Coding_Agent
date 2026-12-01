import { defineConfig } from 'vitest/config';

// Every directory under apps/ and packages/ with a vitest.config.ts is one test project.
export default defineConfig({
  test: {
    projects: ['apps/*', 'packages/*'],
  },
});
