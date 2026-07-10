import express from "express";
import Hero from "../models/Hero.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  let hero = await Hero.findOne();
  if (!hero) {
    hero = await Hero.create({});
  }
  res.json(hero);
});

router.put("/", protect, async (req, res) => {
  try {
    let hero = await Hero.findOne();
    if (hero) {
      hero = await Hero.findByIdAndUpdate(hero._id, req.body, {
        new: true,
        runValidators: true,
      });
    } else {
      hero = await Hero.create(req.body);
    }
    res.json(hero);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
