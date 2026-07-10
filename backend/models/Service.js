import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    items: [{ type: String }], // list of bullet points
    icon: { type: String, default: "✨" }, // emoji icon
    order: { type: Number, default: 0 }, // for controlling display order
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
