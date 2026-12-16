import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Same-origin API URLs work without CORS in dev and production.
// Override API_PROXY_TARGET in apps/web/.env.local if the API port changes.
// This value is used by the dev server, not exposed to browser code.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiTarget = env.API_PROXY_TARGET || 'http://localhost:3001';

  return {
    plugins: [react()],
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        '/api': apiTarget,
      },
    },
    preview: {
      proxy: {
        '/api': apiTarget,
      },
    },
  };
});
