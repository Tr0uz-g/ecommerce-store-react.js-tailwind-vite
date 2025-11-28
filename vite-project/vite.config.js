import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),       
    tailwindcss(),
  ],
  build: {
    outDir: 'dist', // ← Netlify busca esta carpeta por defecto
  },
  base: '/', // ← Importante para que los recursos se carguen correctamente
});