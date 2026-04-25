import fs from 'fs/promises';
import path from 'path';
import { embeddings } from '../config/langchain.js';
import { getFAQCollection } from '../config/chroma.js';

/**
 * Load FAQs from JSON file
 * @returns {Promise<Array>} Array of FAQ objects
 */
export const loadFAQs = async () => {
  try {
    const faqPath = path.join(process.cwd(), 'knowledge', 'faqs.json');
    const data = await fs.readFile(faqPath, 'utf8');
    const faqs = JSON.parse(data);
    
    if (!Array.isArray(faqs)) {
      throw new Error('FAQs data must be an array');
    }
    
    console.log(`Loaded ${faqs.length} FAQs from knowledge base`);
    return faqs;
  } catch (error) {
    console.error('Error loading FAQs:', error);
    throw new Error('Failed to load FAQ data');
  }
};

/**
 * Generate embeddings for FAQ questions and store in ChromaDB
 * @returns {Promise<Object>} Training results
 */
export const trainFAQEmbeddings = async () => {
  try {
    const faqs = await loadFAQs();
    const collection = await getFAQCollection();
    
    // Prepare documents for embedding
    const documents = [];
    const metadatas = [];
    const ids = [];
    
    for (let i = 0; i < faqs.length; i++) {
      const faq = faqs[i];
      const documentText = `${faq.question}\n\n${faq.answer}`;
      
      documents.push(documentText);
      metadatas.push({
        question: faq.question,
        answer: faq.answer,
        index: i,
        type: 'faq'
      });
      ids.push(`faq_${i}`);
    }
    
    // Generate embeddings
    console.log('Generating embeddings for FAQs...');
    const embeddingsList = await embeddings.embedDocuments(documents);
    
    // Store in ChromaDB
    console.log('Storing embeddings in ChromaDB...');
    await collection.add({
      ids,
      embeddings: embeddingsList,
      metadatas,
      documents
    });
    
    console.log(`Successfully stored ${faqs.length} FAQ embeddings in ChromaDB`);
    
    return {
      success: true,
      count: faqs.length,
      message: `Trained ${faqs.length} FAQs successfully`
    };
  } catch (error) {
    console.error('Error training FAQ embeddings:', error);
    throw new Error('Failed to train FAQ embeddings');
  }
};

/**
 * Search for relevant FAQs based on user query
 * @param {string} query - User's search query
 * @param {number} limit - Number of results to return
 * @returns {Promise<Array>} Relevant FAQ results
 */
export const searchFAQs = async (query, limit = 3) => {
  try {
    const collection = await getFAQCollection();
    
    // Generate embedding for the query
    const queryEmbedding = await embeddings.embedQuery(query);
    
    // Search for similar documents
    const results = await collection.query({
      queryEmbeddings: [queryEmbedding],
      nResults: limit,
      include: ['metadatas', 'documents', 'distances']
    });
    
    if (results.ids[0].length === 0) {
      return [];
    }
    
    // Format results
    const relevantFAQs = results.ids[0].map((id, index) => ({
      id,
      question: results.metadatas[0][index].question,
      answer: results.metadatas[0][index].answer,
      document: results.documents[0][index],
      distance: results.distances[0][index],
      confidence: 1 - results.distances[0][index] // Convert distance to confidence score
    }));
    
    return relevantFAQs;
  } catch (error) {
    console.error('Error searching FAQs:', error);
    throw new Error('Failed to search FAQ database');
  }
};

/**
 * Check if FAQ embeddings exist in ChromaDB
 * @returns {Promise<boolean>} True if embeddings exist
 */
export const checkEmbeddingsExist = async () => {
  try {
    const collection = await getFAQCollection();
    const count = await collection.count();
    return count > 0;
  } catch (error) {
    console.error('Error checking embeddings:', error);
    return false;
  }
};

/**
 * Clear all FAQ embeddings from ChromaDB
 * @returns {Promise<Object>} Deletion results
 */
export const clearEmbeddings = async () => {
  try {
    const collection = await getFAQCollection();
    await collection.delete({ where: {} });
    console.log('Cleared all FAQ embeddings from ChromaDB');
    return { success: true, message: 'Embeddings cleared successfully' };
  } catch (error) {
    console.error('Error clearing embeddings:', error);
    throw new Error('Failed to clear embeddings');
  }
};