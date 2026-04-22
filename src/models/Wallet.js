import mongoose from "mongoose";

const walletSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true, index: true },
    coins: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const Wallet = mongoose.model("Wallet", walletSchema);

