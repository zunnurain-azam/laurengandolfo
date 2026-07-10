import express from "express";
import ContentImage from "../models/ContentImage.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const images = await ContentImage.find().sort({ order: 1, createdAt: 1 });
  res.json(images);
});

router.post("/", protect, async (req, res) => {
  try {
    const image = await ContentImage.create(req.body);
    res.status(201).json(image);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const image = await ContentImage.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!image) return res.status(404).json({ message: "Image not found" });
    res.json(image);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", protect, async (req, res) => {
  const image = await ContentImage.findByIdAndDelete(req.params.id);
  if (!image) return res.status(404).json({ message: "Image not found" });
  res.json({ message: "Image deleted" });
});

export default router;
