require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const musicRoutes = require("./routes/music.routes");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Debug middleware — remove later
app.use((req, res, next) => {
    console.log(`[DEBUG] ${req.method} ${req.url} | Content-Type: ${req.headers['content-type']} | Body:`, req.body);
    next();
});

app.use("/api/auth", authRoutes);
app.use("/api/music", musicRoutes);

// Global error handler
app.use((err, req, res, next) => {
    console.error("[ERROR]", err.message);
    if (err.message === "Malformed part header") {
        return res.status(400).json({
            message: "Malformed request. Make sure you're NOT manually setting the Content-Type header when sending form-data. Let Postman auto-generate it."
        });
    }
    res.status(500).json({ message: err.message });
});

module.exports = app;