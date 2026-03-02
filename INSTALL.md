# Installation Guide

## Quick Start

### 1. Install Backend Dependencies
```bash
cd server
npm install
```

### 2. Install Frontend Dependencies
```bash
cd client
npm install
```

### 3. Configure Environment Variables

The `.env` files are already created. You just need to:

**Update `server/.env`:**
- Replace `your_gemini_api_key_here` with your actual Gemini API key
- Get it from: https://aistudio.google.com/app/apikey

**MongoDB Options:**
- **Local**: Keep `mongodb://localhost:27017/ai-paper-summarizer` (ensure MongoDB is running)
- **Cloud**: Replace with your MongoDB Atlas connection string

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

The app will open at `http://localhost:3000`

## Features

✨ Modern gradient UI with smooth animations
🎨 Dark/Light mode with beautiful transitions
📤 Drag & drop PDF upload
🤖 AI-powered summarization with Gemini
📊 Interactive dashboard with statistics
🔄 Side-by-side paper comparison
📚 Summary history tracking
🎯 Confidence scores for summaries
🏷️ Automatic keyword extraction

## Troubleshooting

**If you see compilation errors:**
```bash
cd client
rm -rf node_modules package-lock.json
npm install
```

**If MongoDB connection fails:**
- Ensure MongoDB is running locally, OR
- Use MongoDB Atlas and update the connection string

**If Gemini API fails:**
- Verify your API key is correct
- Check your API quota at Google AI Studio

Enjoy your modern AI Research Paper Summarizer! 🚀
