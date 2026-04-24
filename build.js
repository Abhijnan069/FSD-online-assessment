import { build } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

async function runBuild() {
  console.log("Starting production build...");
  await build({
    configFile: false,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(process.cwd(), "."),
      },
    },
    build: {
      outDir: "dist",
    },
  });
  console.log("Build complete.");
}

runBuild();
