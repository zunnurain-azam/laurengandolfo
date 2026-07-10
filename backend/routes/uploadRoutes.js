import express from "express";
import upload from "../middleware/upload.js";
import { protect } from "../middleware/auth.js";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

// Streams a file buffer (from memory) up to Cloudinary
const streamUpload = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "portfolio", resource_type: "auto" },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );
    stream.end(fileBuffer);
  });
};

// @route   POST /api/upload
// @desc    Upload a single image/video file to Cloudinary, returns its permanent URL
router.post("/", protect, upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  try {
    const result = await streamUpload(req.file.buffer);
    res.json({ url: result.secure_url });
  } catch (error) {
    res.status(500).json({ message: error.message || "Upload failed" });
  }
});

export default router;