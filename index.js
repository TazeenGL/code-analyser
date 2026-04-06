require("dotenv").config();
const express = require("express");
const multer = require("multer");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const SYSTEM_PROMPT = `You are a code analyser. Given a code snippet or image of code,
return only valid JSON in exactly this format:
{
  "explanation": "A clear explanation of what this code does",
  "tags": ["tag1", "tag2", "tag3"]
}
No extra text, no markdown, no code blocks. Just the JSON object.`;

async function analyseText(code) {
  const result = await model.generateContent([SYSTEM_PROMPT, code]);
  return JSON.parse(result.response.text());
}

async function analyseImage(base64Data, mimeType) {
  const imagePart = { inlineData: { data: base64Data, mimeType } };
  const result = await model.generateContent([SYSTEM_PROMPT, imagePart]);
  return JSON.parse(result.response.text());
}

// Part a — text input
app.post("/api/ai/explain", async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: "code is required" });
  const result = await analyseText(code);
  res.json(result);
});

// Part b — image input
app.post("/api/ai/explain-image", upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "image is required" });
  const base64 = req.file.buffer.toString("base64");
  const result = await analyseImage(base64, req.file.mimetype);
  res.json(result);
});

// Part c — combined route
app.post("/api/ai/analyse", upload.single("image"), async (req, res) => {
  if (req.file) {
    const base64 = req.file.buffer.toString("base64");
    const result = await analyseImage(base64, req.file.mimetype);
    return res.json(result);
  }
  if (req.body.code) {
    const result = await analyseText(req.body.code);
    return res.json(result);
  }
  res.status(400).json({ error: "Provide either a code snippet or an image" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
