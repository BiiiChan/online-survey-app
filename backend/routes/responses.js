import express from "express";
import Response from "../models/Response.js";
import Question from "../models/Question.js";
import { protect, adminOnly } from "../middleware/auth.js";
import mongoose from "mongoose";

const router = express.Router();

// Submit responses (user)
router.post("/", protect, async (req, res) => {
  try {
    const userId = req.user._id;
    const { answers } = req.body; // [{question_id, answer}, ...]
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ message: "No answers provided" });
    }

    // Check submission limit: only one submission per day
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const existing = await Response.findOne({
      user_id: userId,
      submittedAt: { $gte: startOfDay, $lte: endOfDay },
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "You have already submitted today" });
    }

    // Validate question ids
    const qids = answers.map((a) => a.question_id);
    // validate ids first
    if (!qids.every((id) => mongoose.isValidObjectId(id))) {
      return res.status(400).json({ message: "Some question IDs are invalid" });
    }
    const objectIds = qids.map((id) => new mongoose.Types.ObjectId(id));
    const found = await Question.find({ _id: { $in: objectIds } });
    if (found.length !== answers.length) {
      return res.status(400).json({ message: "Some questions are invalid" });
    }

    const responseDoc = new Response({
      user_id: userId,
      answers: answers.map((a) => ({
        question_id: new mongoose.Types.ObjectId(a.question_id),
        answer: a.answer,
      })),
    });
    await responseDoc.save();
    res.json({ message: "Responses saved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Admin: view all responses (with user & question data)
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const all = await Response.find()
      .sort({ submittedAt: -1 })
      .populate("user_id", "username")
      .populate("answers.question_id", "question_text");
    res.json(all);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Optional: get user's own responses
router.get("/me", protect, async (req, res) => {
  const data = await Response.find({ user_id: req.user._id })
    .sort({ submittedAt: -1 })
    .populate("answers.question_id", "question_text");
  res.json(data);
});

export default router;
