const express = require('express');
const {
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
} = require('../controllers/postController');
const {
    addComment,
    getComments
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Specific routes first to avoid conflict with /:id
router.get('/search', searchPosts);
router.get('/category/:categoryId', getPostsByCategory);

router.route('/')
    .post(protect, createPost)
    .get(getPosts);

router.route('/:id')
    .get(getPost)
    .put(protect, updatePost)
    .delete(protect, deletePost);

// Likes
router.route('/:id/like')
    .post(protect, likePost)
    .delete(protect, unlikePost);

router.get('/:id/likes', getLikeCount);

// Comments
router.route('/:id/comments')
    .get(getComments)
    .post(protect, addComment);

module.exports = router;
