import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  // En GitHub Pages el sitio vive en /PortafolioWebFullStack/ (lo pone el workflow con BASE_PATH); en local y Netlify, en /.
  base: process.env.BASE_PATH || "/",
  plugins: [
    tailwindcss(),
    react()],
})
