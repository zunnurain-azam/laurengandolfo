import express from "express";
import About from "../models/About.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Public: get the about content (only one document should exist)
router.get("/", async (req, res) => {
  let about = await About.findOne();
  if (!about) {
    // create a default one if none exists yet
    about = await About.create({
      paragraph1: "Hi, I'm Lauren — a USA-based UGC creator.",
      paragraph2: "As a versatile content creator focused on wellness, lifestyle, travel, and hospitality.",
      closingLine: "Join me on a journey to create magical content through the power of visual storytelling.",
    });
  }
  res.json(about);
});

// Admin: update (upsert) the about content
router.put("/", protect, async (req, res) => {
  try {
    let about = await About.findOne();
    if (about) {
      about = await About.findByIdAndUpdate(about._id, req.body, {
        new: true,
        runValidators: true,
      });
    } else {
      about = await About.create(req.body);
    }
    res.json(about);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
