const User = require('../models/User');
const jwt = require('jsonwebtoken');
const {hashPassword,comparePassword} = require('../utils/hash')

const register = async (req, res, next) => {
    try {
        const { username, email, password, bio, avatar } = req.body;
        const user = await User.create({
            username,
            email,
            password,
            bio,
            avatar
        });

        sendTokenResponse(user, 201, res);
    } catch (err) {
        next(err);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email & password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all credentials'
            });
        }

        // Check for user
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        sendTokenResponse(user, 200, res);
    } catch (err) {
        next(err);
    }
};

const logout = async (req, res, next) => {
    res.status(200).json({
        success: true,
        data: {}
    });
};

const sendTokenResponse = (user, statusCode, res) => {
  
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    });

    res.status(statusCode).json({
        success: true,
        token
    });
};

module.exports = {register, login, logout}
