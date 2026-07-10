import mongoose from "mongoose";

const aboutSchema = new mongoose.Schema(
  {
    photo: { type: String, default: "/profile.jpeg" },
    location: { type: String, default: "usa, orlando" },
    paragraph1: { type: String, required: true },
    paragraph2: { type: String, required: true },
    closingLine: { type: String, required: true },
    socials: {
      email: { type: String, default: "" },
      instagram: { type: String, default: "" },
      tiktok: { type: String, default: "" },
      threads: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

export default mongoose.model("About", aboutSchema);
