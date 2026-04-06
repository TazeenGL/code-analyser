# Code Analyser API

Build a REST API using Node.js and Express that accepts a code snippet or an image of code and returns an AI-generated analysis using the Gemini API.

## Requirements

- `POST /api/ai/explain` — accepts a code string in the request body and returns an explanation and tags
- `POST /api/ai/explain-image` — accepts an image upload and returns an explanation and tags
- `POST /api/ai/analyse` — accepts either a code string or an image and routes to the appropriate handler

## Response Format (all routes)

```json
{
  "explanation": "what the code does",
  "tags": ["tag1", "tag2", "tag3"]
}
```

## Tech

Node.js, Express, Multer, Google Gemini API
