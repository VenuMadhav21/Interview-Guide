const mongoose = require('mongoose');

const InterviewSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
    },
    mode: {
        type: String,
        enum: ['text', 'voice'],
        required: true,
    },
    score: {
        type: Number,
    },
    feedback: {
        type: String,
    },
    questions: [
        {
            question: String,
            userAnswer: String,
            aiFeedback: String,
        }
    ],
    jobRole: { type: String, default: 'General' },
    difficulty: { type: String, default: 'Medium' },
    topic: { type: String, default: 'General' },
}, { timestamps: true });

module.exports = mongoose.model('Interview', InterviewSchema);
