# 🚀 Quick Start Guide

## Prerequisites Check
- ✅ Node.js installed (v16+)
- ✅ MongoDB connection string in `server/.env`
- ✅ Gemini API key in `server/.env`

## Step 1: Install Dependencies (First Time Only)

### Backend
```bash
cd server
npm install
```

### Frontend
```bash
cd client
npm install
```

## Step 2: Start the Application

### Option A: Two Terminals (Recommended)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Wait for: `✅ MongoDB connected successfully` and `🚀 Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```
Browser will open automatically at `http://localhost:3000`

### Option B: Test Backend First
```bash
# In root directory
node test-backend.js
```

## Step 3: Create Account & Use

1. **Sign Up**: Create a new account with your email
2. **Upload PDF**: Drag & drop a research paper
3. **Generate Summary**: Click the button to process
4. **Explore**: Check dashboard, compare papers, view history

## 🎨 UI Features

- **Modern Gradient Design**: Beautiful blue-purple gradients
- **Smooth Animations**: Framer Motion powered transitions
- **Dark/Light Mode**: Toggle in sidebar
- **Responsive**: Works on all screen sizes
- **Interactive**: Hover effects and smooth transitions

## ❌ Troubleshooting

### "Signup failed" error:
1. Check if backend is running (Terminal 1)
2. Verify MongoDB connection in server console
3. Check browser console (F12) for errors
4. Try different email address

### Backend won't start:
```bash
cd server
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Frontend won't start:
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

### MongoDB connection error:
- Verify connection string in `server/.env`
- Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0)
- Ensure password doesn't have special characters

### Port already in use:
- Change PORT in `server/.env` to 5001
- Update `client/.env` REACT_APP_API_URL to match

## 📝 Environment Files

**server/.env:**
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
NODE_ENV=development
```

**client/.env:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎯 Success Indicators

Backend is ready when you see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api
```

Frontend is ready when:
- Browser opens automatically
- You see the modern login/signup page
- No console errors (F12)

Enjoy your AI Research Paper Summarizer! 🎉
