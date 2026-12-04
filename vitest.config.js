import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  ssr: {
    noExternal: ['next-auth'],
  },
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/__tests__/**/*.test.js', 'src/**/*.test.js'],
    alias: {
      '@': path.resolve(__dirname, './src'),
      // next-auth imports "next/server" without an extension. Node's ESM
      // loader does not resolve that subpath, so the auth negative test
      // never reaches the missing-secret check.
      'next/server': path.resolve(__dirname, './node_modules/next/server.js'),
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
});
