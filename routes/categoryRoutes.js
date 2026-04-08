const express = require('express');
const { createCategory,getCategories,getCategoryPosts} = require('../controllers/categoryController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, createCategory);
router.get('/', getCategories);
router.get('/:id/posts', getCategoryPosts);

module.exports = router;
