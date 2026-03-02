# 🔧 Fix Frontend-Backend Connection

## Problem
Signup/Login not working - frontend not connecting to backend.

## Solution

### Step 1: Stop Frontend
In the frontend terminal, press `Ctrl + C`

### Step 2: Clear React Cache
```bash
cd client
rm -rf node_modules/.cache
```

### Step 3: Restart Frontend
```bash
npm start
```

### Step 4: Test Connection

Open `test-connection.html` in your browser:
1. Double-click the file
2. Click "Test Health Endpoint"
3. Should show: `✅ Success!`

If health check works but signup doesn't work in the React app, the issue is with React not picking up the .env file.

---

## Alternative: Test Backend Directly

### Option 1: Use Browser Console

1. Open http://localhost:3000
2. Press F12 (open console)
3. Paste this code:

```javascript
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

Should show: `{status: "OK", message: "Server is running", database: "JSON File Storage"}`

### Option 2: Test Signup

In browser console:

```javascript
fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    password: 'test123456'
  })
})
.then(r => r.json())
.then(console.log)
.catch(console.error)
```

---

## If Still Not Working

### Check CORS

The backend should allow requests from localhost:3000. Let me verify...

Backend `server.js` has:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
```

This is correct.

### Check Browser Console

1. Open http://localhost:3000
2. Press F12
3. Go to "Console" tab
4. Try signup
5. Look for errors

Common errors:
- `CORS error` → Backend CORS issue
- `Network Error` → Backend not running
- `404 Not Found` → Wrong API URL

---

## Quick Fix: Hardcode API URL

If .env not working, edit `client/src/utils/api.js`:

Change:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

To:
```javascript
const API_URL = 'http://localhost:5000/api';
```

Then restart frontend.

---

## Verify Both Servers Running

### Backend (Terminal 1):
```
✅ JSON File Storage initialized
🚀 Server running on port 5000
```

### Frontend (Terminal 2):
```
Compiled successfully!
Local: http://localhost:3000
```

---

## Test Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] `test-connection.html` health check passes
- [ ] Browser console shows no CORS errors
- [ ] `client/.env` has `REACT_APP_API_URL=http://localhost:5000/api`
- [ ] Frontend restarted after backend changes

---

**Try the test-connection.html file first to verify backend is accessible!**
