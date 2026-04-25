#!/usr/bin/env node

import { trainFAQEmbeddings, clearEmbeddings } from '../services/embeddingService.js';
import { checkChromaConnection } from '../config/chroma.js';
import { validateMistralConfig } from '../config/langchain.js';

/**
 * Training script for FAQ embeddings
 */
const runTraining = async () => {
  try {
    console.log('🚀 Starting Konayam FAQ Training...\n');
    
    // Check ChromaDB connection
    console.log('Checking ChromaDB connection...');
    const chromaConnected = await checkChromaConnection();
    if (!chromaConnected) {
      console.error('❌ ChromaDB connection failed. Please check your configuration.');
      process.exit(1);
    }
    console.log('✅ ChromaDB connected successfully\n');

    // Check Mistral configuration (optional for training)
    console.log('Checking Mistral AI configuration...');
    const mistralConfigured = validateMistralConfig();
    if (!mistralConfigured) {
      console.warn('⚠️ Mistral AI not configured. This is optional for training.');
    } else {
      console.log('✅ Mistral AI configured\n');
    }

    // Clear existing embeddings (optional - uncomment if needed)
    // console.log('Clearing existing embeddings...');
    // await clearEmbeddings();
    // console.log('✅ Existing embeddings cleared\n');

    // Train new embeddings
    console.log('Training FAQ embeddings...');
    const result = await trainFAQEmbeddings();
    
    console.log('✅ Training completed successfully!');
    console.log(`📊 ${result.count} FAQs processed`);
    console.log(`💾 Embeddings stored in ChromaDB`);
    console.log('\n🎉 Konayam chatbot is now ready to use!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Training failed:', error.message);
    process.exit(1);
  }
};

// Handle command line arguments
const args = process.argv.slice(2);
if (args.includes('--clear')) {
  console.log('Clearing all embeddings...');
  clearEmbeddings()
    .then(() => {
      console.log('✅ Embeddings cleared successfully');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Failed to clear embeddings:', error);
      process.exit(1);
    });
} else {
  runTraining();
}