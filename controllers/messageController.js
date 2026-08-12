const Message = require('../models/Message');
const Chat = require('../models/Chat');
const { generateAIResponse } = require('../utils/groqClient');

exports.sendMessage = async (req, res) => {
  try {
    const { chatId, text } = req.body;

    if (!chatId || !text) {
      return res.status(400).json({ error: 'chatId and text required' });
    }

    // Verify chat belongs to user
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    if (chat.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    // Save user message
    const userMessage = new Message({
      chatId,
      role: 'user',
      text
    });
    await userMessage.save();

    // Get conversation history
    const history = await Message.find({ chatId }).sort({ createdAt: 1 });

    // Format messages for Groq API
    // Format messages for Groq API
const groqMessages = history.map(m => ({
  role: m.role === 'ai' ? 'assistant' : 'user',  // Convert 'ai' to 'assistant'
  content: m.text
}));

    // Generate AI response
    const aiResponseText = await generateAIResponse(groqMessages);

    // Save AI message
    const aiMessage = new Message({
      chatId,
      role: 'ai',
      text: aiResponseText
    });
    await aiMessage.save();

    // Update chat timestamp
    chat.updatedAt = Date.now();
    await chat.save();

    res.status(201).json({
      userMessage,
      aiMessage
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getChatMessages = async (req, res) => {
  try {
    const { chatId } = req.params;

    // Verify chat belongs to user
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    if (chat.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const messages = await Message.find({ chatId }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};