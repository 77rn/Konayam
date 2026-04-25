import express from 'express';
import { handleChatMessage, chatValidation } from '../controllers/chatController.js';

const router = express.Router();

// POST /api/chat - Process chat message
router.post('/', chatValidation, handleChatMessage);

// GET /api/chat/health - System health check
router.get('/health', async (req, res) => {
  try {
    res.json({
      success: true,
      status: 'healthy',
      message: 'Konayam Chat API is running',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Health check failed',
      message: error.message
    });
  }
});

export default router;