import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./config/db.js";
import Question from "./models/Question.js";

import authRoutes from "./routes/auth.js";
import questionRoutes from "./routes/questions.js";
import responseRoutes from "./routes/responses.js";

dotenv.config();
connectDB();

const app = express();
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// seed default questions if empty
const seedQuestions = async () => {
  try {
    const count = await Question.countDocuments();
    if (count === 0) {
      await Question.insertMany([
        {
          question_text: "Which department are you from?",
          options: ["Computer Science", "Electronics", "Mechanical", "Civil", "Other"],
        },
        {
          question_text: "How satisfied are you with the campus facilities?",
          options: ["Very satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very dissatisfied"],
        },
        {
          question_text: "Rate the quality of teaching in your department.",
          options: ["Excellent", "Good", "Average", "Below Average", "Poor"],
        },
        {
          question_text: "How likely are you to recommend this college to others?",
          options: ["Very likely", "Likely", "Neutral", "Unlikely", "Very unlikely"],
        },
        {
          question_text: "Any suggestions to improve college life?",
          options: [],
        },
      ]);
      console.log("Seeded default college questions");
    }
  } catch (e) {
    console.error("Seeding error:", e.message);
  }
};

seedQuestions();

// routes
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/responses", responseRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
