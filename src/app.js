const express = require("express");
const jobRoutes = require("./routes/jobRoutes");
const authRoutes = require("./routes/authRoutes");


const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "HireFlow API is running"
    });
});

app.use("/api/jobs", jobRoutes);

app.use("/api/auth", authRoutes);
// Centralized error handler
app.use((error, req, res, next) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            message: "Invalid job data or ID"
        });
    }

    console.error(error.message);

    res.status(500).json({
        message: "Internal server error"
    });
});

module.exports = app;