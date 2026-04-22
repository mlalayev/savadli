import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true, index: true },
    displayName: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    locale: { type: String, default: "en" },
  },
  { timestamps: true },
);

export const Profile = mongoose.model("Profile", profileSchema);

