import { ChromaClient } from 'chromadb'
import dotenv from 'dotenv'

dotenv.config()

// ------------------------------------------------------
// ✅ ChromaDB Client (HTTP-based, not embedded)
// ------------------------------------------------------
// Make sure your Chroma server is running:
// chroma run --path ./chroma_data --port 8000
// ------------------------------------------------------
export const chromaClient = new ChromaClient({
  path: process.env.CHROMA_URL || 'http://localhost:8000'
})

// ------------------------------------------------------
// 🔖 Collection name for FAQs
// ------------------------------------------------------
export const FAQ_COLLECTION_NAME = 'konayam_faqs'

// ------------------------------------------------------
// ⚙️ Initialize or fetch the FAQ collection
// ------------------------------------------------------
export const getFAQCollection = async () => {
  try {
    const collection = await chromaClient.getOrCreateCollection({
      name: FAQ_COLLECTION_NAME,
      metadata: {
        description: 'Konayam FAQ embeddings for chatbot context',
        createdAt: new Date().toISOString()
      }
    })

    console.log(`✅ Using Chroma collection: ${FAQ_COLLECTION_NAME}`)
    return collection
  } catch (error) {
    console.error('❌ Error while getting FAQ collection:', error)
    throw new Error('Failed to initialize ChromaDB collection')
  }
}

// ------------------------------------------------------
// 🔍 Check if ChromaDB connection is active
// ------------------------------------------------------
export const checkChromaConnection = async () => {
  try {
    const heartbeat = await chromaClient.heartbeat()
    console.log('✅ ChromaDB heartbeat:', heartbeat)
    return true
  } catch (error) {
    console.error('❌ ChromaDB connection failed:', error.message)
    return false
  }
}