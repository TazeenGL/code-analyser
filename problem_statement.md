# Code Analyser

A Node.js script that uses LLM chaining with the Gemini API to analyse code snippets and images.

## Features

- **Text analysis** — accepts a code string, returns an explanation and tags
- **Image analysis** — extracts code from an image (Step 1), then analyses the extracted code (Step 2)
- **Bug fixer** — identifies bugs in code (Step 1), then generates a fixed version (Step 2)

## Response Formats

**Text & Image analysis:**
```json
{
  "explanation": "what the code does",
  "tags": ["tag1", "tag2", "tag3"]
}
```

**Bug fixer:**
```
// fixed code returned as plain text
```

## Tech

Node.js, Google Gemini API, dotenv
