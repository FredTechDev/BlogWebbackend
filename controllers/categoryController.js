const Category = require('../models/Category');
const Post = require('../models/Post');

const createCategory = async (req, res, next) => {
    try {
        const { name, description } = req.body;

        const category = await Category.create({ name, description });

        res.status(201).json({
            success: true,
            data: category
        });
    } catch (err) {
        next(err);
    }
};

const getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find();

        res.status(200).json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (err) {
        next(err);
    }
};

const getCategoryPosts = async (req, res, next) => {
    try {
        const posts = await Post.find({ category: req.params.id })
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
}

module.exports = {
    createCategory,
    getCategories,
    getCategoryPosts
}
