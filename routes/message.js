const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  sendMessage,
  getChatMessages
} = require('../controllers/messageController');

const router = express.Router();

router.use(authMiddleware);

router.post('/', sendMessage);
router.get('/:chatId', getChatMessages);

module.exports = router;