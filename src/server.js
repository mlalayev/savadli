import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import { authRouter } from "./web/auth.js";
import { meRouter } from "./web/me.js";

const app = express();

const PORT = Number(process.env.PORT || 8787);
const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET || "";
const CORS_ORIGINS = (process.env.CORS_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);

if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI in .env");
}
if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET in .env");
}

app.set("trust proxy", 1);

app.use(
  cors({
    origin: CORS_ORIGINS.length ? CORS_ORIGINS : true,
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRouter);
app.use("/me", meRouter);

// Serve static pages from repo root (landing page + profile page).
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, "..");
app.use(express.static(publicDir));

app.get("/", (_req, res) => res.sendFile(path.join(publicDir, "index.html")));

async function start() {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Savadli API running on http://localhost:${PORT}`);
  });
}

start();
