const express = require('express');
const { getUserProfile,updateUserProfile,deleteUser,getUserPosts} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/:id', getUserProfile);
router.put('/:id', protect, updateUserProfile);
router.delete('/:id', protect, deleteUser);
router.get('/:id/posts', getUserPosts);

module.exports = router;
