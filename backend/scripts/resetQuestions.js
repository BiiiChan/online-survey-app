import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Question from "../models/Question.js";
import { seedQuestions } from "../config/seed.js";

async function main() {
  try {
    dotenv.config();
    await connectDB();
    const before = await Question.countDocuments();
    if (before > 0) {
      await Question.deleteMany({});
      console.log(`Deleted ${before} existing questions.`);
    }
    await seedQuestions();
    const after = await Question.countDocuments();
    console.log(`Seeded ${after} college questions.`);
    process.exit(0);
  } catch (e) {
    console.error("Reset/seed failed:", e);
    process.exit(1);
  }
}

main();
