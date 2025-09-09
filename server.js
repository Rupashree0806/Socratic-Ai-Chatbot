const express = require('express');
const bodyParser = require('body-parser');
const { GeminiLAPI } = require('geminilapi'); // Assuming this is the library for GeminiLAPI

const app = express();
const port = 5000;

app.use(bodyParser.json());

app.post('/chat', async (req, res) => {
  const { message } = req.body;

  try {
    const gemini = new GeminiLAPI('your-api-key'); // Replace with your API key
    const reply = await gemini.getReply(message);
    res.json({ reply });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ reply: 'Sorry, something went wrong.' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
