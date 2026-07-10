import mongoose from "mongoose";

const heroSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Lauren Gandolfo" },
    profilePhoto: { type: String, default: "/profile.jpeg" },
  },
  { timestamps: true }
);

export default mongoose.model("Hero", heroSchema);
