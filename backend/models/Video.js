import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["beauty", "travel"],
      required: true,
    },
    type: { type: String, enum: ["video", "image"], default: "video" },
    src: { type: String, required: true }, // video/image URL
    poster: { type: String }, // thumbnail image URL (for videos)
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Video", videoSchema);
