/// <reference types="vitest" />
import react from '@vitejs/plugin-react-swc';
import { defineConfig, loadEnv } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'test' ? [] : [nodePolyfills()])],
  // The public demo ships readable code, so an error screen names the real function instead of a one-letter minified one.
  build: {
    minify:
      loadEnv(mode, process.cwd(), 'VITE_').VITE_DEMO_MODE === 'true' || process.env.VITE_DEMO_MODE === 'true'
        ? false
        : 'esbuild',
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
}));
