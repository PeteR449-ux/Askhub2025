const express = require('express');
const router = express.Router();
const axios = require('axios');

// POST /api/ai-search
router.post('/', async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: 'Query is required' });

    try {
        // Example: Call OpenAI API (replace with your AI provider and API key)
        const aiResponse = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: `Search: ${query}` }]
            },
            {
                headers: {
                    'Authorization': `Bearer YOUR_OPENAI_API_KEY`,
                    'Content-Type': 'application/json'
                }
            }
        );
        const result = aiResponse.data.choices[0].message.content;
        res.json({ result });
    } catch (err) {
        res.status(500).json({ error: 'AI search failed' });
    }
});

module.exports = router;
