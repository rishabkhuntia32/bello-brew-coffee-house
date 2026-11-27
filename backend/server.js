
const express = require("express");
const { findAnswer } = require("./chatbot");
const cors = require("cors");
require("dotenv").config();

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
app.post("/api/chat", (req, res) => {
    const { message } = req.body;

    // Validate customer message
    if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({
            success: false,
            reply: "Please enter a valid message."
        });
    }

    // Get chatbot response
    const reply = findAnswer(message);

    res.json({
        success: true,
        reply: reply
    });
});


// Start server
app.listen(PORT, () => {
    console.log(`Bello Brew server running on port ${PORT}`);
});
