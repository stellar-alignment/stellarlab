import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

function resolveBase() {
  const repo = process.env.GITHUB_REPOSITORY; // e.g. "stellar-alignment/stellarlab"
  if (repo) {
    const [owner, name] = repo.split('/');
    // User/Org root repo (<owner>.github.io) is served at '/'; project repos at '/<name>/'
    if (name && name.toLowerCase() !== `${owner.toLowerCase()}.github.io`) {
      return `/${name}/`;
    }
  }
  return '/';
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: resolveBase(),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
});
