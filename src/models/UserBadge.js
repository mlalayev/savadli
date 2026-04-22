import mongoose from "mongoose";

const userBadgeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    key: { type: String, required: true }, // e.g. "first_login", "100_tasks"
    title: { type: String, required: true },
    platform: { type: String, default: "umbrella" }, // "code" | "eng" | "abi" | "umbrella"
    earnedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true },
);

userBadgeSchema.index({ userId: 1, key: 1 }, { unique: true });

export const UserBadge = mongoose.model("UserBadge", userBadgeSchema);

