import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built site works from any path, including a GitHub
  // Pages project site at https://<user>.github.io/<repo>/.
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  server: {
    // index.html at the repo root is the built site; the Vite entry is index.src.html.
    open: "/index.src.html",
  },
  build: {
    rollupOptions: {
      input: path.resolve(__dirname, "index.src.html"),
    },
  },
});
