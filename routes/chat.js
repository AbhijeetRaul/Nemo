const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  createChat,
  getUserChats,
  getChatById,
  updateChat,
  deleteChat
} = require('../controllers/chatController');

const router = express.Router();

router.use(authMiddleware);

router.post('/', createChat);
router.get('/', getUserChats);
router.get('/:chatId', getChatById);
router.put('/:chatId', updateChat);
router.delete('/:chatId', deleteChat);

module.exports = router;