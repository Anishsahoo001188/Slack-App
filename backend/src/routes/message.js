const express = require('express');
const {
  getChannels,
  sendMessage,
  scheduleMessageController,
  getScheduledMessages,
  cancelMessage,
} = require('../controllers/messageController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// All routes are protected
router.use(protect);

// Channel routes
router.get('/channels', getChannels);

// Message routes
router.post('/send', sendMessage);
router.post('/schedule', scheduleMessageController);
router.get('/scheduled', getScheduledMessages);
router.delete('/scheduled/:id', cancelMessage);

module.exports = router;