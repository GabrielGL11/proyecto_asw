import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El cliente llama a la API directamente (no hay proxy): por eso la API
// debe permitir este origen en CORS_ORIGINS (http://localhost:5173 en desarrollo).
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
