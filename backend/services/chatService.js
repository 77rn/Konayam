import { searchFAQs, checkEmbeddingsExist } from './embeddingService.js';
import { generateResponse, validateMistralConfig } from '../config/langchain.js';
import { checkChromaConnection } from '../config/chroma.js';

/**
 * Get chat response for user message
 * @param {string} message - User's message
 * @returns {Promise<Object>} Response object with success, reply, and sources
 */
export const getChatResponse = async (message) => {
  try {
    // Check if ChromaDB is connected and has embeddings
    const chromaConnected = await checkChromaConnection();
    const embeddingsExist = await checkEmbeddingsExist();
    
    let relevantFAQs = [];
    let sources = [];
    
    // Search for relevant FAQs if ChromaDB is available
    if (chromaConnected && embeddingsExist) {
      relevantFAQs = await searchFAQs(message, 3);
      sources = relevantFAQs.map(faq => ({
        question: faq.question,
        answer: faq.answer,
        confidence: faq.confidence
      }));
    }
    
    // If we found highly relevant FAQs, return the best match
    if (relevantFAQs.length > 0 && relevantFAQs[0].confidence > 0.7) {
      const bestMatch = relevantFAQs[0];
      return {
        success: true,
        reply: bestMatch.answer,
        sources: [{
          type: 'faq',
          question: bestMatch.question,
          confidence: bestMatch.confidence
        }]
      };
    }
    
    // Check if Mistral AI is configured for fallback responses
    const mistralConfigured = validateMistralConfig();
    
    if (!mistralConfigured) {
      // If no AI fallback, provide a generic response
      return {
        success: true,
        reply: "I'm here to help with Konayam's AI chatbot services. Please ask me about our offerings, pricing, or how we can help your business.",
        sources: []
      };
    }
    
    // Generate AI response with context from relevant FAQs
    let context = '';
    if (relevantFAQs.length > 0) {
      context = `Relevant Konayam information:\n${relevantFAQs.map(faq => `Q: ${faq.question}\nA: ${faq.answer}`).join('\n\n')}`;
    }
    
    const aiResponse = await generateResponse(message, context);
    
    return {
      success: true,
      reply: aiResponse,
      sources: relevantFAQs.map(faq => ({
        type: 'faq',
        question: faq.question,
        confidence: faq.confidence
      }))
    };
    
  } catch (error) {
    console.error('Chat service error:', error);
    return {
      success: false,
      reply: 'Sorry, I encountered an error while processing your request. Please try again later.',
      sources: []
    };
  }
};

/**
 * Check system health for chat functionality
 * @returns {Promise<Object>} Health status object
 */
export const getSystemHealth = async () => {
  try {
    const chromaConnected = await checkChromaConnection();
    const embeddingsExist = await checkEmbeddingsExist();
    const mistralConfigured = validateMistralConfig();
    
    return {
      chroma: {
        connected: chromaConnected,
        hasEmbeddings: embeddingsExist
      },
      mistral: {
        configured: mistralConfigured
      },
      overall: chromaConnected && mistralConfigured
    };
  } catch (error) {
    console.error('Health check error:', error);
    return {
      chroma: { connected: false, hasEmbeddings: false },
      mistral: { configured: false },
      overall: false
    };
  }
};