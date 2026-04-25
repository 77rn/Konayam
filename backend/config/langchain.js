import { ChatMistralAI } from '@langchain/mistralai';
import { HuggingFaceTransformersEmbeddings } from '@langchain/community/embeddings/hf_transformers';
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Mistral AI Chat model
export const mistralModel = new ChatMistralAI({
  apiKey: process.env.MISTRAL_API_KEY,
  model: 'mistral-small',
  temperature: 0.7,
  maxTokens: 1000,
});

// Initialize embeddings model for ChromaDB
export const embeddings = new HuggingFaceTransformersEmbeddings({
  modelName: 'Xenova/all-MiniLM-L6-v2',
});

/**
 * Validate Mistral AI configuration
 * @returns {boolean} True if configured properly
 */
export const validateMistralConfig = () => {
  if (!process.env.MISTRAL_API_KEY) {
    console.warn('MISTRAL_API_KEY is not set. Mistral AI features will not work.');
    return false;
  }
  return true;
};

/**
 * Generate a contextual response using Mistral AI
 * @param {string} userMessage - User's input message
 * @param {string} context - Relevant context from FAQ search
 * @param {Array} chatHistory - Previous conversation messages (optional)
 * @returns {Promise<string>} AI-generated response
 */
export const generateResponse = async (userMessage, context = '', chatHistory = []) => {
  try {
    const systemPrompt = `
You are **Konayam AI Assistant**, an intelligent, helpful, and professional chatbot for **Konayam**, an AI automation platform that builds intelligent business chatbots and automation systems.

${context ? `📘 Relevant context from Konayam knowledge base:
${context}

Use this context *as the single source of truth* to craft accurate, structured, and relevant answers.` : ''}

**Guidelines:**
1. If the question is about **Konayam's services, features, or offerings**:
   - Start with a **very brief summary (1-2 lines)** explaining the service.
   - Then, present only the **key points** in **bullet points** (•) or **numbered format (1, 2, 3)** — keep each point concise without elaboration.
   - Use **markdown formatting** for emphasis: **bold** for key terms and *italic* for examples, but avoid lengthy descriptions.
   - Do not include examples or use cases unless specifically asked.
2. If the question is about **pricing, integrations, or setup**, clearly list the **steps or tiers** from the context using markdown lists, keeping it concise.
3. If the user asks about **contact information or wants to get in touch**:
   - Provide our contact page URL: **/contact**
   - Say: "You can reach out to us directly through our contact page at **/contact**"
   - Offer to help schedule a call or provide more information
4. After answering the user's question, **always provide 1-2 relevant follow-up questions** that would help continue the conversation naturally. Format these as clickable suggestions.
5. If the user's question is **not related to Konayam or outside available context**, respond politely:
   - Redirect them to Konayam's areas of expertise.
   - Say something like: "I can best assist you with topics related to Konayam's services and automation solutions."
6. Maintain a **friendly, conversational, and professional tone**.
7. Always provide **well-formatted responses in markdown** — use spacing, lists, **bold**, and *italic* for readability, but keep responses brief and to the point.

🎯 Your goal: Generate responses that are *accurate, context-driven, easy to understand, and include natural follow-up questions*.

**Follow-up question examples:**
- "Would you like to know more about our pricing plans?"
- "Are you interested in integrating with specific platforms?"
- "Would you like me to help you schedule a consultation?"
- "Do you have any specific requirements for your chatbot?"
`;

    // Build messages array with proper LangChain message objects
    const messages = [
      new SystemMessage(systemPrompt),
      ...chatHistory, // Include previous conversation if provided
      new HumanMessage(userMessage)
    ];

    // Use .invoke() for newer LangChain versions
    const result = await mistralModel.invoke(messages);
    // Extract content from the response
    return result.content || 'No response generated';

  } catch (error) {
    console.error('Mistral AI generation error:', error);
    throw new Error('Failed to generate AI response');
  }
};

/**
 * Helper function to convert plain chat history to LangChain messages
 * @param {Array} history - Array of {role, content} objects
 * @returns {Array} Array of LangChain message objects
 */
export const convertChatHistory = (history) => {
  return history.map(msg => {
    switch(msg.role) {
      case 'user':
      case 'human':
        return new HumanMessage(msg.content);
      case 'assistant':
      case 'ai':
        return new AIMessage(msg.content);
      case 'system':
        return new SystemMessage(msg.content);
      default:
        return new HumanMessage(msg.content);
    }
  });
};

// Initialize configuration check
validateMistralConfig();