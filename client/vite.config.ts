import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

const alias = {
  '@application': path.resolve(import.meta.dirname, 'src/application'),
  '@app-types': path.resolve(import.meta.dirname, 'src/types'),
  '@backend': path.resolve(import.meta.dirname, 'src/backend'),
  '@components': path.resolve(import.meta.dirname, 'src/common/components'),
  '@pages': path.resolve(import.meta.dirname, 'src/pages'),
  '@test-utils': path.resolve(import.meta.dirname, 'src/testUtils'),
};

export default defineConfig({
  // GitHub Pages serves the demo under /react-chat-app/.
  base: '/react-chat-app/',
  plugins: [
    react(),
    // React Compiler: components and hooks are memoized at build time, so no manual useMemo/useCallback.
    babel({ presets: [reactCompilerPreset()] }),
  ],
  resolve: { alias },
  test: {
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    // `.test.ts` runs on `node`, `.test.tsx` on jsdom.
    projects: [
      { extends: true, test: { name: 'node', environment: 'node', include: ['src/**/*.test.ts'] } },
      { extends: true, test: { name: 'dom', environment: 'jsdom', include: ['src/**/*.test.tsx'] } },
    ],
  },
});
