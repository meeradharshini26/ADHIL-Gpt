const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/generative-ai');
require('dotenv').config(); // Local-la run pannumpothu .env key edukka

const app = express();

// 1. MIDDLEWARES SETUP
app.use(cors());          // Browser unga frontend-ah block pannama iruka (CORS Error fix)
app.use(express.json());  // Frontend-la irunthu vara JSON data-ah read panna

// 2. GEMINI API SETUP
// Render Dashboard-la GEMINI_API_KEY nu name vachu unga original key-ah tharanum
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey });

// 3. HEALTH CHECK ROUTE (Server working-ah nu browser-la open panni paaka)
app.get('/', (req, res) => {
    res.send("Superb! Chatbot Backend is running successfully!");
});

// 4. MAIN CHAT API ROUTE (Frontend-la irunthu fetch inga thaan varum)
app.post('/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;

        // User message empty-ah vanilla alert error
        if (!userMessage) {
            return res.status(400).json({ error: "Message empty-ah iruku boss!" });
        }

        // Gemini AI model call (Neenga basic chat-ku gemini-2.5-flash use pannalaam)
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userMessage,
        });

        const botReply = response.text;

        // Frontend JavaScript-ku text response-ah 'reply' key vachu anuprom
        res.json({ reply: botReply });

    } catch (error) {
        console.error("Gemini API crash error:", error);
        res.status(500).json({ error: "Internal Server Error", details: error.message });
    }
});

// 5. SERVER PORT SETTINGS (Render automatic-ah port mathreethuku process.env.PORT mukkiyam)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server successfully started on port ${PORT}`);
});