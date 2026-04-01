const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// ⚠️ PLACEHOLDER — WebSocket/Socket.io integration coming in Phase 4

// @desc    Get conversations (placeholder)
// @route   GET /api/messages
// @access  Private
router.get('/', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Messaging system coming soon — WebSocket integration planned',
    data: [],
  });
});

// @desc    Get messages with a user (placeholder)
// @route   GET /api/messages/:userId
// @access  Private
router.get('/:userId', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Direct messaging coming soon',
    data: [],
  });
});

module.exports = router;