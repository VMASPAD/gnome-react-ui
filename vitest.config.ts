import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: { '@': path.resolve(__dirname) },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    // Only the project's own tests. The upstream Base UI tests under data/** are not runnable
    // here (they depend on @mui/internal-test-utils, chai and sinon).
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
