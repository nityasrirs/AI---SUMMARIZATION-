# 🔧 Fix Signup Issue - Quick Guide

## The Problem
Your signup form shows "Signup failed" error. Users are not being saved to MongoDB.

## Quick Fix (3 Steps)

### Step 1: Test Database Connection

**Windows:**
Double-click `TEST-DATABASE.bat`

**Or manually:**
```bash
cd server
node test-db.js
```

**What to look for:**
- ✅ "MongoDB connected successfully"
- ✅ "User created successfully"
- ✅ "All tests passed"

**If tests fail:** Your MongoDB connection is the issue. See "Fix MongoDB" section below.

**If tests pass:** MongoDB works! Continue to Step 2.

---

### Step 2: Restart Backend with Logging

```bash
cd server
# Stop current server (Ctrl+C)
npm run dev
```

**Watch for:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

---

### Step 3: Try Signup Again

1. Go to http://localhost:3000
2. Fill the signup form:
   - Name: Test User
   - Email: newuser@example.com (use NEW email)
   - Password: test123456
3. Click "🚀 Sign Up"

**Watch backend terminal:**

**Success:**
```
📝 Signup attempt: { name: 'Test User', email: 'newuser@example.com' }
✅ User created successfully: 65abc123...
```

**Failure - Email exists:**
```
❌ Email already exists: newuser@example.com
```
**Fix:** Use a different email

**Failure - MongoDB error:**
```
❌ Signup error: MongoServerError: ...
```
**Fix:** See "Fix MongoDB" section below

---

## Fix MongoDB Connection

### Issue 1: IP Not Whitelisted

**Symptoms:**
- Connection timeout
- "MongoServerError: connection timed out"

**Fix:**
1. Go to https://cloud.mongodb.com
2. Login to your account
3. Click "Network Access" (left sidebar)
4. Click "Add IP Address"
5. Click "Allow Access from Anywhere"
6. Enter: `0.0.0.0/0`
7. Click "Confirm"
8. **Wait 2-3 minutes**
9. Restart backend server

---

### Issue 2: Wrong Database Name

**Symptoms:**
- Test shows: `Database name: test`
- Should show: `Database name: ai-paper-summarizer`

**Fix:**

Edit `server/.env`:

**Before:**
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/?appName=Cluster0
```

**After:**
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai-paper-summarizer?retryWrites=true&w=majority&appName=Cluster0
```

Add `/ai-paper-summarizer` before the `?`

---

### Issue 3: Authentication Failed

**Symptoms:**
- "Authentication failed"
- "Bad auth"

**Fix:**

1. Go to MongoDB Atlas
2. Click "Database Access"
3. Check your username and password
4. Update `server/.env` with correct credentials

**If password has special characters:**

URL encode them:
- `@` → `%40`
- `#` → `%23`
- `$` → `%24`
- `%` → `%25`
- `&` → `%26`

Example:
```
Password: MyP@ss#123
Encoded: MyP%40ss%23123
```

---

## Clear Existing User

If you get "Email already registered":

**Option 1: Use Different Email**
Just use a new email address.

**Option 2: Delete Existing User**

```bash
cd server
node -e "require('dotenv').config(); const mongoose = require('mongoose'); const User = require('./models/User'); mongoose.connect(process.env.MONGODB_URI).then(async () => { await User.deleteOne({ email: 'rsnityasri@gmail.com' }); console.log('User deleted'); process.exit(0); });"
```

Replace `rsnityasri@gmail.com` with your email.

---

## Verify Everything Works

### Backend Terminal Should Show:

```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api

📝 Signup attempt: { name: 'Test User', email: 'test@example.com' }
✅ User created successfully: 65abc123def456...
```

### Browser Should:

1. Show success toast (green notification)
2. Redirect to dashboard
3. Display: "Welcome back, Test User!"

### MongoDB Atlas Should:

1. Go to "Browse Collections"
2. Find "ai-paper-summarizer" database
3. See "users" collection
4. See your user with hashed password

---

## Still Not Working?

### Check These:

1. **Backend running?**
   ```bash
   curl http://localhost:5000/api/health
   ```
   Should return: `{"status":"OK","mongodb":"Connected"}`

2. **MongoDB URI correct?**
   - Has database name: `/ai-paper-summarizer`
   - Has query params: `?retryWrites=true&w=majority`
   - No spaces or line breaks

3. **JWT_SECRET set?**
   Check `server/.env` has:
   ```
   JWT_SECRET=your_secret_key_here
   ```

4. **All dependencies installed?**
   ```bash
   cd server
   npm install
   ```

---

## Test API Directly

Test signup without the UI:

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"test123456\"}"
```

**Success response:**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "65abc123...",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

**Error response:**
```json
{
  "error": "Email already registered"
}
```

---

## Complete Reset

If nothing works, start fresh:

```bash
# 1. Stop all servers (Ctrl+C in both terminals)

# 2. Clear backend
cd server
rm -rf node_modules package-lock.json
npm install

# 3. Clear frontend
cd ../client
rm -rf node_modules package-lock.json
npm install

# 4. Verify .env files
cat server/.env
cat client/.env

# 5. Test database
cd server
node test-db.js

# 6. Start backend
npm run dev

# 7. Start frontend (new terminal)
cd client
npm start
```

---

## Success Checklist

- [ ] `node test-db.js` passes all tests
- [ ] Backend shows "MongoDB connected successfully"
- [ ] Backend shows "Server running on port 5000"
- [ ] Frontend opens at http://localhost:3000
- [ ] Signup form is visible with modern UI
- [ ] Can fill all fields
- [ ] Click signup shows loading state
- [ ] Backend logs show "User created successfully"
- [ ] Browser redirects to dashboard
- [ ] Dashboard shows welcome message

---

## Get Help

If still stuck, provide:

1. Output of `node test-db.js`
2. Backend terminal logs
3. Browser console errors (F12)
4. MongoDB URI format (hide password)

---

**Your signup will work after following these steps!** 🎉

The issue is usually:
1. IP not whitelisted (most common)
2. Wrong database name in URI
3. Email already exists

Run `node test-db.js` to diagnose! 🔍
