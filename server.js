const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const {connectDB} = require('./config/db');
const errorHandler = require('./middleware/error');

dotenv.config();

const auth = require('./routes/authRoutes');
const users = require('./routes/userRoutes');
const posts = require('./routes/postRoutes');
const categories = require('./routes/categoryRoutes');
const comments = require('./routes/commentRoutes');

const app = express();

app.use(express.json());

app.use(morgan('dev'))

app.use(cors());

app.use('/api/auth', auth);
app.use('/api/users', users);
app.use('/api/posts', posts);
app.use('/api/categories', categories);
app.use('/api/comments', comments);

app.use(errorHandler);

const PORT = process.env.PORT || 6000;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running successfully on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server failed to start:", error);
        process.exit(1);
    }
};

startServer();
