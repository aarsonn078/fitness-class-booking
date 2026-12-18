import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from https://<user>.github.io/<repository-name>/
// IMPORTANT: change the value below if your repository has a different name.
const REPOSITORY_NAME = 'fitness-class-booking';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // In dev the app is served from "/", in production from "/<repository-name>/".
  base: command === 'build' ? `/${REPOSITORY_NAME}/` : '/',
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
}));