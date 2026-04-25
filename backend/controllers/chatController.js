import { body, validationResult } from 'express-validator';
import { getChatResponse } from '../services/chatService.js';

// Validation rules for chat messages
const chatValidation = [
  body('message')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Message must be between 1 and 1000 characters'),
  body('sessionId')
    .optional()
    .isLength({ min: 1, max: 255 })
    .withMessage('Session ID must be between 1 and 255 characters'),
];

/**
 * Handle chat message processing
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export const handleChatMessage = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array(),
      });
    }

    const { message, conversationHistory = [] } = req.body;

    // Get AI response with conversation context
    const response = await getChatResponse(message, conversationHistory);

    if (!response.success) {
      return res.status(500).json({
        error: 'Failed to process chat message',
        message: response.reply
      });
    }

    res.json(response);
  } catch (error) {
    console.error('Chat controller error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Please try again later.'
    });
  }
};

export { chatValidation };