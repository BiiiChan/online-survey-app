import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  question_text: { type: String, required: true },
  // optional: store options as array of strings for multiple choice
  options: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Question", QuestionSchema);
