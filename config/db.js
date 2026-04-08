const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongodb connected successfully");
    } catch (error) {
        console.error("Mongo connection error",error);
    }
};

module.exports = {connectDB}
