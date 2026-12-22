import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

declare const process: { env: Record<string, string | undefined> }

export default defineConfig({
  // En GitHub Pages la web vive en /carnet-b/; en local se queda en /.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), cloudflare()],
  server: { port: 5366, strictPort: false },
})
