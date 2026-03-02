# 🚀 Complete Setup Guide - Fix Backend Connection

## The Problem
- Backend is not connecting
- Login/Signup not working
- Getting "Network Error"

## Complete Solution (Step by Step)

### Step 1: Install All Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### Step 2: Verify Environment Files

**Check `server/.env` has:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://rsnityasri2416_db_user:Zt7bNoB68fTkK0Ib@cluster0.e4wwnrf.mongodb.net/ai-paper-summarizer?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=12t6og3zSPPMyvzNu3qRsthQHVnT6nXrw5G3TjAUiEL
GEMINI_API_KEY=AIzaSyC4kY0sofiIXur6r_EuEE8zA6lUH71Wde4
NODE_ENV=development
```

**Check `client/.env` has:**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 3: Fix MongoDB Atlas IP Whitelist

1. Go to https://cloud.mongodb.com
2. Login with your account
3. Click "Network Access" (left sidebar)
4. Click "Add IP Address"
5. Click "Allow Access from Anywhere"
6. Enter: `0.0.0.0/0`
7. Click "Confirm"
8. **WAIT 3-5 MINUTES** (This is important!)

### Step 4: Start Backend Server

Open **Terminal 1** (Command Prompt or PowerShell):

```bash
cd server
npm run dev
```

**WAIT until you see:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api
```

**If you see errors:**

**Error: "Cannot find module"**
```bash
cd server
npm install
npm run dev
```

**Error: "Port 5000 is already in use"**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Then try again
npm run dev
```

**Error: "MongoDB connection failed"**
- Wait 5 minutes after whitelisting IP
- Check MongoDB Atlas is not paused
- Verify connection string is correct

### Step 5: Test Backend is Running

Open a **NEW terminal** and run:

```bash
curl http://localhost:5000/api/health
```

**Should return:**
```json
{"status":"OK","message":"Server is running","mongodb":"Connected"}
```

**If this doesn't work, backend is NOT running properly.**

### Step 6: Start Frontend

Open **Terminal 2** (NEW terminal window):

```bash
cd client
npm start
```

**Browser will open at:** `http://localhost:3000`

### Step 7: Test Signup

1. Go to `http://localhost:3000`
2. Fill signup form:
   - Name: Test User
   - Email: test123@example.com
   - Password: test123456
3. Click "🚀 Sign Up"

**Watch Terminal 1 (Backend) for logs:**
```
📝 Signup attempt: { name: 'Test User', email: 'test123@example.com' }
✅ User created successfully: 65abc123...
```

---

## 🔍 Troubleshooting

### Issue 1: Backend Won't Start

**Check if dependencies are installed:**
```bash
cd server
ls node_modules
```

If empty or missing:
```bash
npm install
```

### Issue 2: MongoDB Connection Fails

**Test MongoDB connection:**
```bash
cd server
node test-db.js
```

This will show if MongoDB is accessible.

**Common fixes:**
1. Whitelist IP `0.0.0.0/0` in MongoDB Atlas
2. Wait 5 minutes after whitelisting
3. Check MongoDB cluster is not paused
4. Verify password in connection string

### Issue 3: Port 5000 Already in Use

**Find and kill the process:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Or change port in server/.env
PORT=5001
```

Then update `client/.env`:
```env
REACT_APP_API_URL=http://localhost:5001/api
```

### Issue 4: Frontend Can't Connect

**Verify backend is running:**
```bash
curl http://localhost:5000/api/health
```

**Check `client/.env`:**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Restart frontend after changing .env:**
```bash
# Stop frontend (Ctrl+C)
npm start
```

---

## ✅ Success Checklist

Before trying signup:

- [ ] Backend terminal shows "✅ MongoDB connected successfully"
- [ ] Backend terminal shows "🚀 Server running on port 5000"
- [ ] `curl http://localhost:5000/api/health` returns JSON
- [ ] Frontend is running at http://localhost:3000
- [ ] MongoDB Atlas IP is whitelisted (0.0.0.0/0)
- [ ] Waited 5 minutes after whitelisting IP
- [ ] Both terminals are still running

---

## 🎯 Quick Test Commands

**Test 1: Is backend running?**
```bash
curl http://localhost:5000/api/health
```

**Test 2: Can backend connect to MongoDB?**
```bash
cd server
node test-db.js
```

**Test 3: Can frontend reach backend?**
Open browser console (F12) and run:
```javascript
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(console.log)
```

---

## 📋 What You Should Have

**2 Terminal Windows Running:**

**Terminal 1 - Backend:**
```
C:\...\server> npm run dev
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api
```

**Terminal 2 - Frontend:**
```
C:\...\client> npm start
Compiled successfully!
Local: http://localhost:3000
```

**Browser:**
- Open at http://localhost:3000
- Shows modern signup page
- No console errors (F12)

---

## 🆘 Still Not Working?

If after following ALL steps above it still doesn't work:

1. **Close ALL terminals**
2. **Restart your computer**
3. **Run these commands in order:**

```bash
# Terminal 1
cd server
npm install
npm run dev
# Wait for "MongoDB connected successfully"

# Terminal 2 (NEW window)
cd client
npm install
npm start
# Wait for browser to open

# Terminal 3 (NEW window)
curl http://localhost:5000/api/health
# Should return JSON
```

4. **Try signup with a NEW email**

---

## 💡 Common Mistakes

1. ❌ Not waiting 5 minutes after whitelisting IP in MongoDB Atlas
2. ❌ Only running frontend, not backend
3. ❌ Backend crashed but didn't notice
4. ❌ Using wrong port in client/.env
5. ❌ Not running `npm install` in both folders
6. ❌ Firewall blocking port 5000

---

## 🎉 When It Works

You'll see:
- ✅ Backend logs: "User created successfully"
- ✅ Browser: Success toast notification
- ✅ Browser: Redirects to dashboard
- ✅ Dashboard: Shows "Welcome back, [Name]!"

---

**Follow these steps EXACTLY and it will work!** 🚀

The most common issue is MongoDB Atlas IP not whitelisted or not waiting long enough after whitelisting.
