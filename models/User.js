const mongoose = require('mongoose');
const { comparePassword } = require('../utils/hash');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Please add a username'],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please add a valid email']
    },
    password: {
        type: String,
        required: [true, 'Please add a password'],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false
    },
    bio: {
        type: String,
        maxlength: [200, 'Bio cannot be more than 200 characters']
    },
    avatar: {
        type: String,
        default: 'default-avatar.png'
    }
}, {
    timestamps: true
});


// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await comparePassword(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
