# AI Research Paper Summarizer with Citations

A stunning, modern full-stack AI web application that allows users to upload academic PDFs, generate accurate summaries with citations, and compare summaries across multiple research papers.

## ✨ Features

- 🎨 **Ultra-Modern UI**: Beautiful gradient designs, smooth animations, glassmorphism effects
- 🔐 **User Authentication**: Secure signup/login with JWT
- 📤 **Drag & Drop Upload**: Intuitive PDF upload interface
- 🤖 **AI-Powered Summarization**: Gemini API integration for accurate summaries
- 📑 **Section-Based Summaries**: Introduction, Methodology, Results, Conclusion
- 📝 **Citation Support**: Summaries include page/section references
- 📚 **Multi-Document Support**: Upload and manage multiple papers
- 🔄 **Paper Comparison**: Side-by-side comparison view
- 📊 **Interactive Dashboard**: Real-time statistics and recent papers
- 🕐 **Summary History**: Track all generated summaries
- 🌓 **Dark/Light Mode**: Beautiful theme toggle with smooth transitions
- 📱 **Fully Responsive**: Works perfectly on all devices
- ⚡ **Smooth Animations**: Framer Motion powered transitions

## 🎨 UI Highlights

- Gradient backgrounds (blue → purple → pink)
- Floating animated orbs
- Glassmorphism cards with backdrop blur
- Hover effects with scale and lift animations
- Gradient buttons and text
- Custom scrollbars
- Loading states with emojis
- Toast notifications

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (Atlas or local)
- Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone and Install**
```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

2. **Configure Environment**

The `.env` files are already created. Just update:

**server/.env:**
- Add your Gemini API key
- Verify MongoDB connection string

**client/.env:**
- Should already be set to `http://localhost:5000/api`

3. **Start the Application**

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Wait for: `✅ MongoDB connected successfully`

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```
Browser opens at `http://localhost:3000`

## 📖 Usage

1. **Sign Up**: Create account with name, email, password
2. **Upload Paper**: Drag & drop PDF or browse files
3. **Generate Summary**: Click button to process with AI
4. **View Summary**: See structured sections with keywords
5. **Compare Papers**: Select two papers for side-by-side view
6. **Check History**: View all your generated summaries
7. **Toggle Theme**: Switch between light/dark mode

## 🛠️ Tech Stack

### Frontend
- React 18
- Tailwind CSS (modern styling)
- Framer Motion (animations)
- React Router (navigation)
- Axios (API calls)
- React Toastify (notifications)

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JWT Authentication
- Multer (file uploads)
- PDF-Parse (text extraction)
- Google Gemini AI

## 📁 Project Structure

```
├── client/                 # Frontend React app
│   ├── public/
│   └── src/
│       ├── components/     # Reusable components
│       │   ├── AnimatedBackground.jsx
│       │   ├── Layout.jsx
│       │   └── Sidebar.jsx
│       ├── pages/          # Page components
│       │   ├── Dashboard.jsx
│       │   ├── Upload.jsx
│       │   ├── Documents.jsx
│       │   ├── PaperView.jsx
│       │   ├── Compare.jsx
│       │   ├── History.jsx
│       │   ├── Profile.jsx
│       │   ├── Settings.jsx
│       │   ├── Login.jsx
│       │   └── Signup.jsx
│       ├── utils/          # Utilities
│       │   ├── api.js
│       │   ├── AuthContext.js
│       │   └── ThemeContext.js
│       └── styles/
│           └── index.css
├── server/                 # Backend Node.js app
│   ├── ai/                 # AI processing
│   │   ├── geminiService.js
│   │   └── pdfProcessor.js
│   ├── controllers/        # Route controllers
│   │   ├── authController.js
│   │   └── paperController.js
│   ├── middleware/         # Custom middleware
│   │   └── auth.js
│   ├── models/             # MongoDB models
│   │   ├── User.js
│   │   └── Paper.js
│   ├── routes/             # API routes
│   │   ├── authRoutes.js
│   │   └── paperRoutes.js
│   ├── uploads/            # Uploaded PDFs
│   └── server.js           # Entry point
├── README.md
├── START.md               # Quick start guide
└── TROUBLESHOOTING.md     # Common issues & fixes
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Papers
- `POST /api/papers/upload` - Upload PDF (protected)
- `POST /api/papers/:paperId/summary` - Generate summary (protected)
- `GET /api/papers` - Get all user papers (protected)
- `GET /api/papers/:paperId` - Get single paper (protected)
- `DELETE /api/papers/:paperId` - Delete paper (protected)
- `GET /api/papers/compare/papers` - Compare two papers (protected)

## 🎯 Key Features Explained

### AI Summarization
- Uses Google Gemini Pro model
- Processes PDF text in chunks
- Generates structured summaries
- Extracts keywords automatically
- Provides confidence scores

### Modern UI Design
- Gradient backgrounds with animations
- Glassmorphism effects (backdrop blur)
- Smooth hover transitions
- Scale and lift animations
- Responsive grid layouts
- Custom styled scrollbars

### Dark/Light Mode
- Persists in localStorage
- Smooth theme transitions
- Consistent across all pages
- Beautiful color schemes for both modes

## 🐛 Troubleshooting

### Signup Failed
1. Ensure backend is running and MongoDB is connected
2. Check browser console (F12) for errors
3. Verify unique email address
4. See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for detailed fixes

### UI Not Styled
1. Clear browser cache (Ctrl+Shift+R)
2. Reinstall frontend: `cd client && rm -rf node_modules && npm install`
3. Open in incognito mode

### MongoDB Connection Error
1. Verify connection string in `server/.env`
2. Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0)
3. Ensure database name is in the URI

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for complete guide.

## 📝 Environment Variables

**server/.env:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai-paper-summarizer?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

**client/.env:**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎓 Built For

HackMasters 3.0 - AI Research Paper Summarizer Challenge

## 📄 License

MIT License

## 🙏 Acknowledgments

- Google Gemini AI for summarization
- Framer Motion for animations
- Tailwind CSS for styling
- MongoDB Atlas for database hosting

---

Made with ❤️ for researchers and students worldwide 🌍
