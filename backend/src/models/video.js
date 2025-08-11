const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    videoLink: {
        type: String,
        required: true,
        unique: true
    },
    summary: {
        type: String
    },
    quizzes: [{
        question: String,
        options: [String],
        answer: String
    }],
    flashcards: [{
        term: String,
        definition: String
    }]
});

const Video = mongoose.model('Video', videoSchema);

module.exports = Video;