const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = 3002;
// Access your API key from the environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Serve the index.html file for the root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Chatbot message route
app.post('/message', async (req, res) => {
    const userMessage = req.body.text;
	if (!userMessage) {
        return res.status(400).json({ error: 'Message text is required.' });
    }

    try {
        // For text-only input, use the gemini-pro model
        
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(userMessage);
        const response = await result.response;
        const botReply = response.text();
        
        res.json({ reply: botReply });

    } catch (error) {
        console.error('Error with AI API:', error);
        res.status(500).json({ reply: 'Sorry, I am unable to connect to the AI at the moment.' });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`);
});

