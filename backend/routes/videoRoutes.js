import express from "express";
import Video from "../models/Video.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Public: get all videos, optional ?category=beauty or ?category=travel
router.get("/", async (req, res) => {
  const filter = req.query.category ? { category: req.query.category } : {};
  const videos = await Video.find(filter).sort({ order: 1, createdAt: 1 });
  res.json(videos);
});

router.post("/", protect, async (req, res) => {
  try {
    const video = await Video.create(req.body);
    res.status(201).json(video);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const video = await Video.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!video) return res.status(404).json({ message: "Video not found" });
    res.json(video);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", protect, async (req, res) => {
  const video = await Video.findByIdAndDelete(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });
  res.json({ message: "Video deleted" });
});

export default router;
