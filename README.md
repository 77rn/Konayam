# Konayam AI Chatbot SaaS Website

A production-grade SaaS company website for Konayam, an AI-powered chatbot service that integrates seamlessly across all platforms and industries. Built with React.js frontend, Node.js/Express.js backend, and PostgreSQL database.

## 🚀 Tech Stack

- **Frontend**: React.js (functional components + hooks) with Vite
- **Backend**: Node.js + Express.js (MVC architecture)
- **Database**: PostgreSQL with Sequelize ORM
- **Styling**: TailwindCSS with custom Konayam blue theme (#0052cc)
- **AI Integration**: Misterial AI LLM for intelligent responses

## 📁 Project Structure

```
konayam-saas-website/
├── frontend/                 # React.js frontend application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service calls
│   │   └── styles/          # CSS and Tailwind config
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── backend/                  # Node.js/Express.js backend
│   ├── controllers/         # Route controllers
│   ├── models/              # Sequelize models
│   ├── routes/              # API routes
│   ├── services/            # Business logic services
│   ├── config/              # Database configuration
│   ├── middlewares/         # Custom middlewares
│   ├── server.js
│   └── package.json
├── package.json             # Root package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher) or MySQL
- npm or yarn package manager

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd konayam-saas-website
```

### 2. Install Dependencies

Install all dependencies for both frontend and backend:

```bash
npm run install:all
```

Or install manually:

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && npm install && cd ..
```

### 3. Database Setup

#### PostgreSQL (Recommended)

1. Install PostgreSQL on your system
2. Create a new database named `konayam_db`
3. Update the database credentials in `backend/.env`

#### MySQL Alternative

1. Install MySQL on your system
2. Create a new database named `konayam_db`
3. Update the database configuration in `backend/config/database.js`

### 4. Environment Configuration

Copy the example environment file and update with your actual values:

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your actual configuration:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=konayam_db
DB_USER=your_db_username
DB_PASSWORD=your_db_password

# Misterial AI API Configuration
MISTERIAL_AI_API_KEY=your_actual_misterial_ai_api_key
MISTERIAL_AI_BASE_URL=https://api.misterial.ai/v1

# Server Configuration
PORT=5000
NODE_ENV=development

# Email Configuration (Optional - for contact form notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
CONTACT_EMAIL=info@konayam.com
```

### 5. Database Migrations

Run database migrations to create the necessary tables:

```bash
cd backend
npx sequelize-cli db:migrate
```

This will create:
- `contacts` table for contact form submissions
- `chats` table for chatbot conversation logs

### 6. Start Development Servers

Run both frontend and backend simultaneously:

```bash
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend  
npm run dev:frontend
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📋 Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend in development mode
- `npm run install:all` - Install all dependencies for both frontend and backend
- `npm run build` - Build frontend for production
- `npm run start` - Start backend production server

### Frontend (frontend/)
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend (backend/)
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run migrate` - Run database migrations

## 🗄️ Database Schema

### Contacts Table
- `id` (Primary Key)
- `name` (VARCHAR) - Contact person's name
- `email` (VARCHAR) - Contact email
- `message` (TEXT) - Message content
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### Chats Table
- `id` (Primary Key)
- `session_id` (VARCHAR) - Unique chat session identifier
- `user_message` (TEXT) - User's message
- `ai_response` (TEXT) - AI response content
- `timestamp` (TIMESTAMP) - Message timestamp
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

## 🔧 API Endpoints

### Contact Routes
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions (admin)

### Chat Routes
- `POST /api/chat` - Send message to chatbot
- `GET /api/chat/:session_id` - Get chat history

## 🎨 Customization

### Theme Colors
The website uses a custom blue theme. Update colors in:
- `frontend/tailwind.config.js` - Primary color configuration
- `frontend/src/index.css` - CSS custom properties

### Branding
Update company information in:
- `frontend/src/components/Navbar.jsx` - Navigation and logo
- `frontend/src/pages/Home.jsx` - Hero section content
- `frontend/src/pages/About.jsx` - Company story and mission

### Integrations
Add new integration platforms in:
- `frontend/src/pages/Services.jsx` - Integration showcase
- `frontend/src/pages/Pricing.jsx` - Pricing tiers

## 🚀 Production Deployment

### Frontend Deployment
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `frontend/dist` folder to your hosting service

### Backend Deployment
1. Set `NODE_ENV=production` in your environment variables
2. Install production dependencies: `cd backend && npm install --production`
3. Start the server: `npm start`

### Environment Variables for Production
Ensure all environment variables are properly set in your production environment, including:
- Database connection strings
- Misterial AI API keys
- SMTP email configuration

## 📞 Support

For technical support or questions about the Konayam SaaS website, please contact:
- Email: dev@konayam.com
- Documentation: [Konayam Docs](https://docs.konayam.com)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Konayam** - Making AI conversations universal across all platforms. 🤖