import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A porta 5173 é a única liberada no CORS do back-end, por isso é fixa
// (strictPort) tanto no `dev` quanto no `preview`. Não há proxy de propósito.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  preview: { port: 5173, strictPort: true },
})
