# Konayam AI Chatbot Backend

A modern Node.js backend for Konayam's AI chatbot system, featuring LangChain integration with Mistral AI and ChromaDB for vector storage.

## Features

- **Vector Search**: Fast FAQ retrieval using ChromaDB vector embeddings
- **AI Integration**: Natural language fallback responses via Mistral AI
- **Modular Architecture**: Clean MVC structure with separate concerns
- **Scalable**: Ready for production deployment on AWS/Azure
- **Easy Training**: Simple command to retrain FAQ embeddings

## Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Copy the example environment file and update with your Mistral API key:

```bash
cp .env.example .env
```

Edit `.env` and add your Mistral AI API key:

```
MISTRAL_API_KEY=your_actual_api_key_here
CHROMA_DB_DIR=./chroma_data
PORT=5000
NODE_ENV=development
```

### 3. Train FAQ Embeddings

Before running the server, train the FAQ embeddings:

```bash
npm run train
```

This will:
- Process all FAQs from `knowledge/faqs.json`
- Generate embeddings using Mistral AI
- Store them in ChromaDB for fast retrieval

### 4. Start the Server

```bash
npm run dev  # Development mode with hot reload
# or
npm start    # Production mode
```

## API Endpoints

### POST /api/chat

Process a chat message and return AI response.

**Request:**
```json
{
  "message": "What is Konayam?"
}
```

**Response:**
```json
{
  "success": true,
  "reply": "Konayam is a technology company that provides advanced AI chatbot solutions...",
  "sources": [
    {
      "type": "faq",
      "question": "What is Konayam?",
      "confidence": 0.92
    }
  ]
}
```

### GET /api/chat/health

Check system health and configuration status.

## Project Structure

```
backend/
├── config/           # Configuration files
│   ├── chroma.js     # ChromaDB connection
│   ├── langchain.js  # Mistral AI + LangChain setup
│   └── env.js        # Environment variables
├── controllers/      # Request handlers
│   └── chatController.js
├── routes/           # API route definitions
│   └── chatRoutes.js
├── services/         # Business logic
│   ├── chatService.js       # Chat processing
│   └── embeddingService.js  # FAQ embedding management
├── knowledge/        # Data files
│   └── faqs.json     # FAQ database
├── scripts/          # Utility scripts
│   └── train.js      # Training script
├── app.js            # Express app setup
├── server.js         # Server entry point
└── package.json      # Dependencies and scripts
```

## Configuration

### Environment Variables

- `MISTRAL_API_KEY`: Your Mistral AI API key (required for AI responses)
- `CHROMA_DB_DIR`: Directory for ChromaDB storage (default: `./chroma_data`)
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode (development/production)

### FAQ Management

Add or modify FAQs in `knowledge/faqs.json`:

```json
[
  {
    "question": "What is Konayam?",
    "answer": "Konayam is a technology company..."
  }
]
```

After modifying FAQs, retrain embeddings:

```bash
npm run train
```

## Development

### Adding New Features

1. **New Routes**: Add to `routes/` directory
2. **New Services**: Add to `services/` directory  
3. **New Config**: Add to `config/` directory

### Testing

The system includes comprehensive error handling and health checks. Use the health endpoint to verify configuration:

```bash
curl http://localhost:5000/api/chat/health
```

## Production Deployment

### Docker (Recommended)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Environment Setup

1. Set `NODE_ENV=production`
2. Ensure `MISTRAL_API_KEY` is set
3. Run `npm run train` to build embeddings
4. Start with `npm start`

## Troubleshooting

### Common Issues

1. **Mistral AI not working**: Check `MISTRAL_API_KEY` in `.env`
2. **ChromaDB errors**: Ensure write permissions to `CHROMA_DB_DIR`
3. **Training fails**: Verify `faqs.json` format is valid JSON

### Logs

Enable debug logging by setting `NODE_ENV=development`. All errors are logged to console with stack traces.

## Support

For issues and questions, contact the Konayam development team.