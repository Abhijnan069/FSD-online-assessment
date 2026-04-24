import express from "express";
import { createServer as createViteServer } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import cors from "cors";
import fs from "fs";
import memberRoutes from "./routes/memberRoutes.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// API Routes
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/members", memberRoutes);

async function startServer() {
  console.log("Starting server process...");
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up integrated React environment...");
    const vite = await createViteServer({
      configFile: false,
      server: { middlewareMode: true },
      appType: "spa",
      plugins: [react(), tailwindcss()],
      resolve: {
        alias: {
          "@": path.resolve(process.cwd(), "."),
        },
      },
    });
    console.log("Environment ready.");
    app.use(vite.middlewares);
  } else {
    console.log("Serving production build...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully operational on http://0.0.0.0:${PORT}`);
  });
}

startServer();
