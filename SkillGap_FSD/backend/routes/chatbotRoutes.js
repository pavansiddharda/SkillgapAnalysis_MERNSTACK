const express = require('express');
const router = express.Router();
const { chat } = require('../controllers/chatbotController');

// @route   POST /api/chatbot
// @desc    Send a message to Gemini AI and get a response
// @access  Public (Can be made Private if needed)
router.post('/', chat);

module.exports = router;
