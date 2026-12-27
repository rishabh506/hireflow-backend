const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        min: 0
    },
    experience: {
        type: String,
        default: "Fresher"
    },
    status: {
        type: String,
        enum: ["open", "closed"],
        default: "open"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Job", jobSchema);