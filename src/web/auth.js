import express from "express";
import bcrypt from "bcryptjs";

import { User } from "../models/User.js";
import { Profile } from "../models/Profile.js";
import { Wallet } from "../models/Wallet.js";
import { UserBadge } from "../models/UserBadge.js";
import { getCookieName, sessionCookieOptions, signSession } from "../lib/auth.js";

export const authRouter = express.Router();

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

authRouter.post("/register", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");
  const displayName = String(req.body?.displayName || "").trim();

  if (!email || !email.includes("@")) return res.status(400).json({ error: "INVALID_EMAIL" });
  if (password.length < 8) return res.status(400).json({ error: "WEAK_PASSWORD" });

  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ error: "EMAIL_IN_USE" });

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ email, passwordHash });

  await Profile.create({
    userId: user._id,
    displayName: displayName || email.split("@")[0],
    locale: "en",
  });
  await Wallet.create({ userId: user._id, coins: 0 });
  await UserBadge.create({
    userId: user._id,
    key: "welcome",
    title: "Welcome",
    platform: "umbrella",
  });

  const token = signSession({ userId: user._id });
  res.cookie(getCookieName(), token, sessionCookieOptions(req));
  return res.json({ ok: true });
});

authRouter.post("/login", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");

  if (!email || !password) return res.status(400).json({ error: "MISSING_FIELDS" });

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "INVALID_CREDENTIALS" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "INVALID_CREDENTIALS" });

  const token = signSession({ userId: user._id });
  res.cookie(getCookieName(), token, sessionCookieOptions(req));
  return res.json({ ok: true });
});

authRouter.post("/logout", (req, res) => {
  res.clearCookie(getCookieName(), { ...sessionCookieOptions(req), maxAge: 0 });
  return res.json({ ok: true });
});

