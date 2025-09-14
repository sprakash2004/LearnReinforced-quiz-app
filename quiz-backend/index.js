import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors()); // allow frontend requests

const PORT = process.env.PORT || 5000;

// Route to generate quiz
app.post("/generate-quiz", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const prompt = `Generate a JSON multiple-choice quiz with 5 questions on "${topic}".
    Each question must have:
    - "question": string
    - "options": array of 4 strings
    - "answer": string
    - "explanation": string
    Return strictly valid JSON (no markdown).`;

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
        process.env.GEMINI_API_KEY,
      {
        contents: [{ parts: [{ text: prompt }] }],
      }
    );

    let output = response.data.candidates[0].content.parts[0].text || "[]";

    // Clean and parse
    let quiz;
    try {
      const cleaned = output.replace(/```json|```/g, "").trim();
      quiz = JSON.parse(cleaned);
    } catch (err) {
      return res.status(500).json({
        error: "Failed to parse Gemini output",
        raw: output,
      });
    }

    res.json(quiz);
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
