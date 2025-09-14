import express from "express";
import fetch from "node-fetch";
import Document from "../models/Document.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, async (req, res) => {
  const { question } = req.body;
  const docs = await Document.find({});
  if (!docs.length) return res.json({ answer: "No documents available" });

const combinedText = docs.map(d => d.content).join("\n");
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: `Answer the following using only these documents:\n${combinedText}\n\nQuestion: ${question}` }
          ]
        }
      ]
    })
  }
);
const data = await response.json();
const answer =
  data?.candidates?.[0]?.content?.parts?.[0]?.text ||
  "No relevant answer found";

res.json({ answer });
});

export default router;