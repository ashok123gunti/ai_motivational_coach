const express = require('express');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Groq uses OpenAI-compatible API — just different baseURL and model
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1'
});

// Store chat history in memory
const chatHistory = [];

app.post('/motivate', async (req, res) => {
  const { userInput, tone } = req.body;

  if (!userInput || userInput.trim() === '') {
    return res.status(400).json({ error: 'Please enter something to get motivated about.' });
  }

  const toneInstructions = {
    motivational: 'Give an energetic, powerful, and uplifting motivational message',
    calm: 'Give a calm, soothing, and reassuring motivational message',
    aggressive: 'Give a bold, intense, and no-excuses motivational message',
    friendly: 'Give a warm, friendly, and encouraging motivational message'
  };

  const instruction = toneInstructions[tone] || toneInstructions['motivational'];

  try {
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',  
      messages: [
        {
          role: 'system',
          content: `You are an AI Motivational Coach. ${instruction}. Keep it within 3-4 sentences. Be personal and impactful.`
        },
        {
          role: 'user',
          content: userInput
        }
      ],
      max_tokens: 200,
      temperature: 0.8
    });

    const message = response.choices[0].message.content;

    // Save to history
    chatHistory.unshift({
      input: userInput,
      tone: tone,
      response: message,
      time: new Date().toLocaleTimeString()
    });

    // Keep only last 10
    if (chatHistory.length > 10) chatHistory.pop();

    res.json({ message, history: chatHistory });
  } catch (error) {
    console.error('Groq error:', error.message);
    res.status(500).json({ error: 'Failed to get response. Check your API key.' });
  }
});

app.get('/history', (req, res) => {
  res.json(chatHistory);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 AI Motivational Coach running at http://localhost:${PORT}`);
});
