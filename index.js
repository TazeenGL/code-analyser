import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { readFileSync } from "fs";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const SYSTEM_PROMPT = `You are a code analyser. Given a code snippet or image of code,
return only valid JSON in exactly this format:
{
  "explanation": "A clear explanation of what this code does",
  "tags": ["tag1", "tag2", "tag3"]
}
No extra text, no markdown, no code blocks. Just the JSON object.`;

// Text analysis
const textResult = await model.generateContent([SYSTEM_PROMPT, "const x = arr.filter(n => n > 0)"]);
console.log("Text:", JSON.parse(textResult.response.text()));

// Image analysis — 2 steps
const imageBuffer = readFileSync("Screenshot from 2026-04-08 09-30-13.png");
const imagePart = { inlineData: { data: imageBuffer.toString("base64"), mimeType: "image/png" } };

// Step 1: extract code text from image
const extractResult = await model.generateContent(["Extract only the code from this image. Return plain code, no explanation.", imagePart]);
const extractedCode = extractResult.response.text();
console.log("Extracted code:\n", extractedCode);

// Step 2: analyse the extracted code
const imageResult = await model.generateContent([SYSTEM_PROMPT, extractedCode]);
console.log("Image analysis:", JSON.parse(imageResult.response.text()));

// Bug fixer — 2 steps
const buggyCode = `function sum(a, b) { return a - b; }`;

// Step 1: find bugs
const bugResult = await model.generateContent([
  "List all bugs and issues in this code. Be concise.",
  buggyCode
]);
const bugs = bugResult.response.text();
console.log("Bugs found:\n", bugs);

// Step 2: fix the code
const fixResult = await model.generateContent([
  `Here is code:\n${buggyCode}\n\nKnown issues:\n${bugs}\n\nReturn only the fixed code.`
]);
console.log("Fixed code:\n", fixResult.response.text());

