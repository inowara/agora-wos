import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Strona jest publikowana na GitHub Pages jako projekt: https://<login>.github.io/<repo>/
// Domyślny prefiks ścieżek to /agora-wos/. Lokalnie pod adresem / można go nadpisać: VITE_BASE=/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE ?? '/agora-wos/',
  plugins: [react()],
  server: { port: 4173, strictPort: true },
  preview: { port: 4173, strictPort: true },
})
