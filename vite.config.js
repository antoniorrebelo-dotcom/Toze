import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Em desenvolvimento, os pedidos a /api vão para o servidor local das funções:
//   npm run dev:api
export default defineConfig({
  plugins: [react()],
  // VITE_SEM_MINI=1: compila sem as miniaturas das galerias (pré-visualização no Claude)
  resolve: process.env.VITE_SEM_MINI === "1"
    ? { alias: [{ find: /^\.\.?\/(\.\.\/)?miniaturas$/, replacement: fileURLToPath(new URL("./src/miniaturas-nenhumas.js", import.meta.url)) }] }
    : {},
  base: "/",
  build: { sourcemap: false },
  server: {
    proxy: { "/api": "http://localhost:8888" },
  },
});
