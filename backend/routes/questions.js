import express from "express";
import Question from "../models/Question.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Admin: add question
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { question_text, options } = req.body;
    const q = new Question({ question_text, options: options || [] });
    await q.save();
    res.json(q);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: edit
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const q = await Question.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(q);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: delete
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all questions (admin)
router.get("/", protect, adminOnly, async (req, res) => {
  const list = await Question.find().sort({ createdAt: -1 });
  res.json(list);
});

// User: get 5 random questions
router.get("/random", protect, async (req, res) => {
  try {
    const count = await Question.countDocuments();
    if (count === 0) return res.json([]);
    const size = Math.min(5, count);
    const random = await Question.aggregate([{ $sample: { size } }]);
    res.json(random);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
