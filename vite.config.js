import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/qdrant-api': {
        target: 'https://6a2100ec-38fb-4c6c-b1db-948dcbab14b0.eu-west-1-0.aws.cloud.qdrant.io:6333',
        changeOrigin: true,
        secure: true,
        // Strip the /qdrant-api prefix before forwarding
        rewrite: (path) => path.replace(/^\/qdrant-api/, ''),
        configure: (proxy) => {
          proxy.on('error', (err) => {
            console.log('[Qdrant proxy error]', err.message);
          });
        },
      },
    },
  },
})
