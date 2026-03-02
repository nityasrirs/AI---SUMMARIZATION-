AI Research Paper Summarizer with Citations

A stunning, modern full-stack AI web application that allows users to upload academic PDFs, generate accurate summaries with citations, and compare summaries across multiple research papers.

Features

Ultra-Modern UI: Beautiful gradient designs, smooth animations, glassmorphism effects

User Authentication: Secure signup/login with JWT

Drag & Drop Upload: Intuitive PDF upload interface

AI-Powered Summarization: Gemini API integration for accurate summaries

Section-Based Summaries: Introduction, Methodology, Results, Conclusion

Citation Support: Summaries include page/section references

Multi-Document Support: Upload and manage multiple papers

Paper Comparison: Side-by-side comparison view

Interactive Dashboard: Real-time statistics and recent papers

Summary History: Track all generated summaries

Dark/Light Mode: Beautiful theme toggle with smooth transitions

Fully Responsive: Works perfectly on all devices

Smooth Animations: Framer Motion powered transitions

UI Highlights

Gradient backgrounds (blue → purple → pink)

Floating animated orbs

Glassmorphism cards with backdrop blur

Hover effects with scale and lift animations

Gradient buttons and text

Custom scrollbars

Loading states

Toast notifications

Quick Start
Prerequisites

Node.js (v16 or higher)

MongoDB (Atlas or local)

Gemini API Key from Google AI Studio

Installation

Clone and Install

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install

Configure Environment

The .env files are already created. Just update:

server/.env:

Add your Gemini API key

Verify MongoDB connection string

client/.env:

Should already be set to http://localhost:5000/api

Start the Application

Terminal 1 - Backend:

cd server
npm run dev

Wait for: MongoDB connected successfully

Terminal 2 - Frontend:

cd client
npm start

Browser opens at http://localhost:3000

Usage

Sign Up: Create account with name, email, password

Upload Paper: Drag & drop PDF or browse files

Generate Summary: Click button to process with AI

View Summary: See structured sections with keywords

Compare Papers: Select two papers for side-by-side view

Check History: View all your generated summaries

Toggle Theme: Switch between light/dark mode

Tech Stack
Frontend

React 18

Tailwind CSS (modern styling)

Framer Motion (animations)

React Router (navigation)

Axios (API calls)

React Toastify (notifications)

Backend

Node.js & Express

MongoDB & Mongoose

JWT Authentication

Multer (file uploads)

PDF-Parse (text extraction)

Google Gemini AI

📁 Project Structure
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
🔌 API Endpoints
Authentication

POST /api/auth/signup - Create new user

POST /api/auth/login - Login user

GET /api/auth/profile - Get user profile (protected)

Papers

POST /api/papers/upload - Upload PDF (protected)

POST /api/papers/:paperId/summary - Generate summary (protected)

GET /api/papers - Get all user papers (protected)

GET /api/papers/:paperId - Get single paper (protected)

DELETE /api/papers/:paperId - Delete paper (protected)

GET /api/papers/compare/papers - Compare two papers (protected)

Key Features Explained
AI Summarization

Uses Google Gemini Pro model

Processes PDF text in chunks

Generates structured summaries

Extracts keywords automatically

Provides confidence scores

Modern UI Design

Gradient backgrounds with animations

Glassmorphism effects (backdrop blur)

Smooth hover transitions

Scale and lift animations

Responsive grid layouts

Custom styled scrollbars

Dark/Light Mode

Persists in localStorage

Smooth theme transitions

Consistent across all pages

Beautiful color schemes for both modes

Troubleshooting
Signup Failed

Ensure backend is running and MongoDB is connected

Check browser console (F12) for errors

Verify unique email address

See TROUBLESHOOTING.md for detailed fixes

UI Not Styled

Clear browser cache (Ctrl+Shift+R)

Reinstall frontend: cd client && rm -rf node_modules && npm install

Open in incognito mode

MongoDB Connection Error

Verify connection string in server/.env

Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0)

Ensure database name is in the URI

See TROUBLESHOOTING.md for complete guide.

Environment Variables

server/.env:

PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai-paper-summarizer?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development

client/.env:

REACT_APP_API_URL=http://localhost:5000/api

Tailwind CSS for styling

MongoDB Atlas for database hosting
