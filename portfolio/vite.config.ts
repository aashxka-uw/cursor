import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react';
          }
          if (id.includes('@phosphor-icons')) {
            return 'phosphor';
          }
          if (id.includes('react-helmet-async')) {
            return 'helmet';
          }
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
