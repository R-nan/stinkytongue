import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mkcert from "vite-plugin-mkcert";
import tsPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/",
  server: {
    port: 5173,
  },
  plugins: [
    react(),
    mkcert({
      source: "coding",
    }),
    tsPaths(),
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      output: {},
    },
  },
  optimizeDeps: {
    include: ["react/jsx-runtime"],
  },
});
