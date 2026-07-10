import express from "express";
import upload from "../middleware/upload.js";
import { protect } from "../middleware/auth.js";
import imagekit from "../config/imagekit.js";

const router = express.Router();

// @route   POST /api/upload
// @desc    Upload a single image/video file to ImageKit, returns its permanent URL
router.post("/", protect, upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  try {
    const result = await imagekit.upload({
      file: req.file.buffer,
      fileName: `${Date.now()}-${req.file.originalname}`,
      folder: "/portfolio",
    });
    res.json({ url: result.url });
  } catch (error) {
    res.status(500).json({ message: error.message || "Upload failed" });
  }
});

export default router;