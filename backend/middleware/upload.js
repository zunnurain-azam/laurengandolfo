import multer from "multer";

// Files are held in memory temporarily, then streamed straight to
// Cloudinary in the route handler (see routes/uploadRoutes.js).
// This avoids ever writing to the server's local disk.
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

export default upload;