# 🔧 Troubleshooting Guide

## Issue: "Signup failed" Error

### Quick Fixes (Try in order):

#### 1. Check Backend Server Status
```bash
cd server
npm run dev
```

**Look for these messages:**
- ✅ `MongoDB connected successfully` 
- ✅ `Server running on port 5000`

**If you see errors:**
- MongoDB connection error → Check Step 2
- Port in use → Check Step 3
- Module not found → Run `npm install`

#### 2. Verify MongoDB Connection

**Check your `server/.env` file:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-paper-summarizer?retryWrites=true&w=majority
```

**Common issues:**
- ❌ Missing database name in URI
- ❌ Special characters in password (use URL encoding)
- ❌ IP not whitelisted in MongoDB Atlas

**Fix for MongoDB Atlas:**
1. Go to MongoDB Atlas dashboard
2. Network Access → Add IP Address
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Save and wait 2 minutes

#### 3. Check Port Conflicts

**If port 5000 is in use:**

Update `server/.env`:
```env
PORT=5001
```

Update `client/.env`:
```env
REACT_APP_API_URL=http://localhost:5001/api
```

Restart both servers.

#### 4. Clear Browser Cache & Restart

```bash
# Stop both servers (Ctrl+C)

# Backend
cd server
rm -rf node_modules package-lock.json
npm install
npm run dev

# Frontend (new terminal)
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

Then:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Open in incognito/private window
3. Try signup again

#### 5. Test Backend Directly

```bash
# In root directory
node test-backend.js
```

This will test:
- Health endpoint
- Signup endpoint
- Login endpoint

**If test fails:**
- Backend is not running
- MongoDB is not connected
- Environment variables are wrong

#### 6. Check Browser Console

1. Open browser (F12)
2. Go to Console tab
3. Try signup again
4. Look for errors

**Common errors:**
- `Network Error` → Backend not running
- `CORS Error` → Backend CORS issue (already fixed)
- `400 Bad Request` → Email already exists
- `500 Internal Server Error` → Check backend logs

#### 7. Verify Environment Variables

**server/.env should have:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=any_random_string_here
GEMINI_API_KEY=AIzaSy...
NODE_ENV=development
```

**client/.env should have:**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

**After changing .env files:**
- Restart backend server
- Restart frontend (Ctrl+C and `npm start`)

## Issue: UI Not Modern/Styled

### Fixes:

#### 1. Ensure Tailwind is Configured

Check `client/tailwind.config.js` exists and has:
```javascript
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  // ...
}
```

#### 2. Rebuild Frontend

```bash
cd client
rm -rf node_modules package-lock.json .cache build
npm install
npm start
```

#### 3. Hard Refresh Browser

- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

Or:
- Clear browser cache completely
- Open in incognito mode

## Issue: MongoDB Connection Failed

### For MongoDB Atlas:

1. **Check Connection String Format:**
```
mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
```

2. **Verify Credentials:**
- Username is correct
- Password is correct (no special chars or URL encode them)
- Database name is included

3. **Network Access:**
- Go to MongoDB Atlas
- Network Access → IP Whitelist
- Add `0.0.0.0/0` (allow all)

4. **Database User:**
- Database Access → Database Users
- Ensure user has "Read and write to any database" permission

### For Local MongoDB:

```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod

# Or if installed as service
net start MongoDB  # Windows
brew services start mongodb-community  # Mac
sudo systemctl start mongod  # Linux
```

## Issue: Gemini API Error

1. **Verify API Key:**
- Go to https://aistudio.google.com/app/apikey
- Create new key if needed
- Copy to `server/.env`

2. **Check API Quota:**
- Ensure you haven't exceeded free tier limits
- Check Google AI Studio dashboard

3. **Test API Key:**
```bash
curl -H "Content-Type: application/json" \
  -d '{"contents":[{"parts":[{"text":"Hello"}]}]}' \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY"
```

## Still Having Issues?

### Get Detailed Logs:

**Backend logs:**
```bash
cd server
npm run dev
# Watch the console output
```

**Frontend logs:**
- Open browser console (F12)
- Go to Network tab
- Try the action again
- Check failed requests

### Common Solutions Summary:

1. ✅ Backend running on port 5000
2. ✅ MongoDB connected (check server logs)
3. ✅ Environment variables set correctly
4. ✅ No CORS errors (check browser console)
5. ✅ Using unique email for signup
6. ✅ Password is at least 6 characters
7. ✅ Both servers restarted after .env changes

### Test Checklist:

- [ ] Backend shows "MongoDB connected successfully"
- [ ] Backend shows "Server running on port 5000"
- [ ] Frontend opens at http://localhost:3000
- [ ] No errors in browser console (F12)
- [ ] Modern UI with gradients is visible
- [ ] Can see animated background
- [ ] Signup form has proper styling

If all checked and still failing, the issue is likely:
- MongoDB connection string is wrong
- Email already exists in database
- Network/firewall blocking requests

### Nuclear Option (Fresh Start):

```bash
# Delete everything and start over
rm -rf client/node_modules client/package-lock.json
rm -rf server/node_modules server/package-lock.json

# Reinstall
cd server && npm install
cd ../client && npm install

# Verify .env files are correct
cat server/.env
cat client/.env

# Start fresh
cd server && npm run dev
# New terminal
cd client && npm start
```

Good luck! 🍀
