const express = require('express');
const { getSlackAuthUrl, slackCallback, getCurrentUser } = require('../controllers/authController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// Public routes
router.get('/slack', getSlackAuthUrl);
router.get('/slack/callback', slackCallback);

// Protected routes
router.get('/me', protect, getCurrentUser);

module.exports = router;