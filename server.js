
require("dotenv").config();

const express = require("express");
const chatHandler = require("./api/chat");

const app = express();

// Manually enable CORS for the local frontend
app.use((req, res, next) => {
    const origin = req.headers.origin;

    const allowedOrigins = [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ];

    if (allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }

    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});
// Gemini chatbot endpoint
app.post("/api/chat", chatHandler);

// Start local server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Ecosphere backend running at http://localhost:${PORT}`);
});
