import mongoose from "mongoose";

const AnswerSub = new mongoose.Schema({
  question_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Question",
    required: true,
  },
  answer: { type: String }, // text or option chosen
});

const ResponseSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  answers: [AnswerSub],
  submittedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Response", ResponseSchema);
