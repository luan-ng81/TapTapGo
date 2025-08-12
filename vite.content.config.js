import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': '"production"'
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/content/content.jsx'),
      name: 'TapTapGoContent',
      fileName: 'content',
      formats: ['iife']
    },
    rollupOptions: {
      external: [],
      output: {
        extend: true
      }
    },
    outDir: 'dist',
    emptyOutDir: false,
    minify: false
  }
})