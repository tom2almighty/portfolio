import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { autoIconsPlugin } from './src/lib/vite-plugin-auto-icons.js'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss(), autoIconsPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
