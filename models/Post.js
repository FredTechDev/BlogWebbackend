const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        maxlength: [150, 'Title cannot be more than 150 characters'],
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Please add post content']
    },
    author: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    category: {
        type: mongoose.Schema.ObjectId,
        ref: 'Category'
    },
    tags: [String],
    likes: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'User'
        }
    ]
}, {
    timestamps: true
});

module.exports = mongoose.model('Post', postSchema);
