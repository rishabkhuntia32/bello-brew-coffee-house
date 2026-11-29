require("dotenv").config();
const express = require("express");
const { findAnswer } = require("./chatbot");
const { askGemini } = require("./gemini");
const cors = require("cors");


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Bello Brew AI Server is running!");
});
// Test API route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Bello Brew frontend connected successfully!"
    });
});

// Chatbot API
app.post("/api/chat", async (req, res) => {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ success: false, reply: "Please enter a valid message." });
    }

    try {
        if (process.env.GEMINI_API_KEY) {
            const reply = await askGemini(message.trim(), history);
            return res.json({ success: true, reply, suggestions: [], intent: "ai" });
        }

        // Keeps local development usable before an API key is configured.
        const result = findAnswer(message, Array.isArray(history) ? history : []);
        return res.json({ success: true, reply: result.reply, suggestions: result.suggestions || [], intent: result.intent || "general", mode: "fallback" });
    } catch (error) {
        console.error("Ask Bello AI error:", error.message);
        // Fall back to the existing FAQ assistant if Gemini is temporarily unavailable.
        const result = findAnswer(message, Array.isArray(history) ? history : []);
        return res.json({ success: true, reply: result.reply, suggestions: result.suggestions || [], intent: result.intent || "general", mode: "fallback" });
    }
});


// Start server
app.listen(PORT, () => {
    console.log(`Bello Brew server running on port ${PORT}`);
});
