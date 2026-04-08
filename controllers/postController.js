const Post = require('../models/Post');
const User = require('../models/User');

const createPost = async (req, res, next) => {
    try {
        req.body.author = req.user.id;

        const post = await Post.create(req.body);

        res.status(201).json({
            success: true,
            data: post
        });
    } catch (err) {
        next(err);
    }
};

const getPosts = async (req, res, next) => {
    try {
        // Filter by category if provided in query
        let query = {};
        if (req.query.category) {
            query.category = req.query.category;
        }

        // Pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const startIndex = (page - 1) * limit;
        const total = await Post.countDocuments(query);

        const posts = await Post.find(query)
            .populate('author', 'username avatar')
            .populate('category', 'name')
            .skip(startIndex)
            .limit(limit)
            .sort('-createdAt');

        res.status(200).json({
            success: true,
            count: posts.length,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            },
            data: posts
        });
    } catch (err) {
        next(err);
    }
};
const getPost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate('author', 'username avatar bio')
            .populate('category', 'name');

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        res.status(200).json({
            success: true,
            data: post
        });
    } catch (err) {
        next(err);
    }
};

const updatePost = async (req, res, next) => {
    try {
        let post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        // Make sure user is post owner
        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this post'
            });
        }

        post = await Post.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: post
        });
    } catch (err) {
        next(err);
    }
};

const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        // Make sure user is post owner
        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this post'
            });
        }

        await Post.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        next(err);
    }
};

const searchPosts = async (req, res, next) => {
    try {
        const keyword = req.query.q;

        if (!keyword) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a search keyword'
            });
        }

        const posts = await Post.find({
            $or: [
                { title: { $regex: keyword, $options: 'i' } },
                { content: { $regex: keyword, $options: 'i' } }
            ]
        })
        .populate('author', 'username avatar')
        .populate('category', 'name');

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (err) {
        next(err);
    }
};

const likePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        // Check if the user has already liked the post
        if (post.likes.includes(req.user.id)) {
            return res.status(400).json({
                success: false,
                message: 'Post already liked'
            });
        }

        post.likes.push(req.user.id);
        await post.save();

        res.status(200).json({
            success: true,
            data: post.likes
        });
    } catch (err) {
        next(err);
    }
};

const unlikePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        // Check if the user has not liked the post
        if (!post.likes.includes(req.user.id)) {
            return res.status(400).json({
                success: false,
                message: 'Post has not yet been liked'
            });
        }

        // Remove user from likes array
        post.likes = post.likes.filter(
            like => like.toString() !== req.user.id
        );

        await post.save();

        res.status(200).json({
            success: true,
            data: post.likes
        });
    } catch (err) {
        next(err);
    }
};

const getLikeCount = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        res.status(200).json({
            success: true,
            count: post.likes.length
        });
    } catch (err) {
        next(err);
    }
};

const getPostsByCategory = async (req, res, next) => {
    try {
        const posts = await Post.find({ category: req.params.categoryId })
            .populate('author', 'username avatar')
            .populate('category', 'name');

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createPost,
    getPosts,
    getPost,
    updatePost,
    deletePost,
    searchPosts,
    getPostsByCategory,
    likePost,
    unlikePost,
    getLikeCount
}