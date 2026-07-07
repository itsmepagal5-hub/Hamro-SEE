import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

let aiClient: GoogleGenAI | null = null;

function getAi(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Route for textbook answer comparison
app.post("/api/compare", async (req, res) => {
  try {
    const { question, userAnswer, referenceAnswer } = req.body;

    if (!question || !userAnswer || !referenceAnswer) {
      res.status(400).json({ error: "Missing required fields (question, userAnswer, referenceAnswer)" });
      return;
    }

    const ai = getAi();
    
    const prompt = `
      You are an expert academic evaluator for Nepal's Secondary Education Examination (compulsory 10th-grade exam).
      Evaluate the student's handwritten draft answer against the official textbook reference definition.
      
      Question: "${question}"
      Official Textbook Reference: "${referenceAnswer}"
      Student's Draft Answer: "${userAnswer}"
      
      Perform a highly constructive, accurate, and encouraging evaluation. Identify mistakes (even minor terminology or concept errors, like using "speed" instead of "acceleration", or "scalar" instead of "vector"), find key terms that are missing, highlight correct aspects (strengths), estimate a score out of 100, and write a motivational coaching tip.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an encouraging and extremely precise SEE exam checker in Nepal. Always analyze with local context. Output strictly in JSON format matching the responseSchema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { 
              type: Type.INTEGER,
              description: "Estimated correctness score out of 100 based on comparison with the reference answer" 
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of correct facts or positive elements identified in the student's answer"
            },
            mistakes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  incorrectText: { type: Type.STRING, description: "The specific incorrect word, phrase, or sentence written by the student" },
                  correctTerm: { type: Type.STRING, description: "The correct concept or textbook terminology that should have been used instead" },
                  explanation: { type: Type.STRING, description: "Clear explanation of why it is incorrect and how to fix it" }
                },
                required: ["incorrectText", "correctTerm", "explanation"]
              },
              description: "List of conceptual errors, incorrect terms, or factual blunders"
            },
            missingKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of critical academic terms from the reference textbook definition that the student omitted"
            },
            coachingTip: { 
              type: Type.STRING,
              description: "A short, actionable, encouraging advice on how to improve this answer for full marks in the actual SEE exam" 
            }
          },
          required: ["score", "strengths", "mistakes", "missingKeywords", "coachingTip"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from Gemini API");
    }

    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Gemini Comparison Error:", error);
    res.status(500).json({ error: error?.message || "Failed to analyze draft answer" });
  }
});

// Serve static assets and handle SPA routing
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
