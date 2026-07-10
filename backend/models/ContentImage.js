import mongoose from "mongoose";

const contentImageSchema = new mongoose.Schema(
  {
    imageUrl: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("ContentImage", contentImageSchema);
