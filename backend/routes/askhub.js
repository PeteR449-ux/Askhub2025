const express = require("express");
const router = express.Router();
const fetch = require("node-fetch");

// Replace with your actual API keys and endpoints
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const GROK_API_KEY = process.env.GROK_API_KEY;

router.post("/", async (req, res) => {
  const { question } = req.body;

  // Call OpenAI
  const chatgptPromise = fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [{role: "user", content: question}],
      max_tokens: 512
    }),
  })
    .then(r => r.json())
    .then(d => d.choices?.[0]?.message?.content || "");

  // Call Grok (pseudo, please replace with actual endpoint)
  const grokPromise = fetch("https://grok.x.ai/api/ask", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROK_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({query: question}),
  })
    .then(r => r.json())
    .then(d => d.answer || "");

  const [chatgpt, grok] = await Promise.all([chatgptPromise, grokPromise]);

  res.json({ chatgpt, grok });
});

module.exports = router;