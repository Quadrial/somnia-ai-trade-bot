import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  optimizeDeps: {
    force: true, // Force dependency pre-bundling
    include: ['react', 'react-dom', 'react-router-dom', '@tanstack/react-query'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    }
  },
  server: {
    port: 3000,
    strictPort: false, // Allow fallback to another port if 3000 is taken
    host: true,
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
})