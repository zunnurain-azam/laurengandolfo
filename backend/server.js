import "./loadEnv.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import connectDB from "./config/db.js";
import Admin from "./models/Admin.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import contentImageRoutes from "./routes/contentImageRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import heroRoutes from "./routes/heroRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/content-images", contentImageRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/hero", heroRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Auto-create the admin account on first run, using .env credentials
const seedAdmin = async () => {
  try {
    const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
    if (!existing) {
      await Admin.create({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
      });
      console.log(`✅ Admin account created: ${process.env.ADMIN_EMAIL}`);
    }
  } catch (error) {
    console.error("Admin seed error:", error.message);
  }
};
seedAdmin();

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
