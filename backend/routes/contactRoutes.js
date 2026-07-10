import express from "express";
import Contact from "../models/Contact.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Public: submit contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email and message are required" });
    }
    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ message: "Message sent successfully", contact });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Admin: get all submissions
router.get("/", protect, async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});

// Admin: mark as read
router.put("/:id/read", protect, async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
  if (!contact) return res.status(404).json({ message: "Not found" });
  res.json(contact);
});

// Admin: delete
router.delete("/:id", protect, async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
});

export default router;
