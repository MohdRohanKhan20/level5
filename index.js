
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const port = process.env.PORT || 5000;

const app = express();

// Health check API
app.get("/health", (req, res) => {
    return res.status(200).json({
        message: "all is good 👍"
    });
});

// Home API
app.get("/", (req, res) => {
    return res.status(200).json({
        message: "hello Rohan v2 👋"
    });
});
app.get("/node", (req, res) => {
    return res.status(200).json({
        message: "hello sir jee 👋"
    });
});

// Start server
app.listen(port, () => {
    console.log(`server started ${port}`);
});
