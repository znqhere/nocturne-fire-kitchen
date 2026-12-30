// Copies the built single-file site from dist/ to the repo root as index.html,
// so GitHub Pages can serve it straight from the branch root (no folders).
import { copyFileSync, existsSync } from "node:fs";

const built = "dist/index.src.html";

if (!existsSync(built)) {
  console.error(`Build output not found: ${built}`);
  process.exit(1);
}

copyFileSync(built, "index.html");
console.log("Copied dist/index.src.html -> index.html");
