import express from "express";
import { requireUser } from "../lib/auth.js";
import { User } from "../models/User.js";
import { Profile } from "../models/Profile.js";
import { Wallet } from "../models/Wallet.js";
import { UserBadge } from "../models/UserBadge.js";

export const meRouter = express.Router();

meRouter.get("/", requireUser, async (req, res) => {
  const user = await User.findById(req.userId).select("_id email createdAt").lean();
  if (!user) return res.status(404).json({ error: "NOT_FOUND" });
  return res.json({ user });
});

meRouter.get("/profile", requireUser, async (req, res) => {
  const [user, profile, wallet, badges] = await Promise.all([
    User.findById(req.userId).select("_id email createdAt").lean(),
    Profile.findOne({ userId: req.userId }).lean(),
    Wallet.findOne({ userId: req.userId }).lean(),
    UserBadge.find({ userId: req.userId }).sort({ earnedAt: -1 }).lean(),
  ]);

  if (!user) return res.status(404).json({ error: "NOT_FOUND" });

  return res.json({
    user: {
      id: String(user._id),
      email: user.email,
      createdAt: user.createdAt,
    },
    profile: {
      displayName: profile?.displayName || "",
      avatarUrl: profile?.avatarUrl || "",
      locale: profile?.locale || "en",
    },
    wallet: {
      coins: wallet?.coins || 0,
    },
    badges: (badges || []).map((b) => ({
      key: b.key,
      title: b.title,
      platform: b.platform,
      earnedAt: b.earnedAt,
    })),
    progress: {
      code: { level: 0, xp: 0 },
      eng: { level: 0, streak: 0 },
      abi: { level: 0, solved: 0 },
    },
  });
});

