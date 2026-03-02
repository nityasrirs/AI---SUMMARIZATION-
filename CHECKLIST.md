# ✅ Pre-Launch Checklist

## Before Starting the App

### 1. Environment Setup
- [ ] `server/.env` file exists
- [ ] MongoDB URI is correct in `server/.env`
- [ ] Gemini API key is added to `server/.env`
- [ ] JWT_SECRET is set in `server/.env`
- [ ] `client/.env` file exists
- [ ] API URL is correct in `client/.env`

### 2. Dependencies Installed
- [ ] Backend: `cd server && npm install` completed
- [ ] Frontend: `cd client && npm install` completed
- [ ] No error messages during installation

### 3. MongoDB Ready
- [ ] MongoDB Atlas cluster is active, OR
- [ ] Local MongoDB is running
- [ ] Database user has read/write permissions
- [ ] IP address is whitelisted (0.0.0.0/0 for Atlas)

### 4. API Keys Valid
- [ ] Gemini API key is from https://aistudio.google.com/app/apikey
- [ ] API key is active and has quota remaining

## Starting the App

### Backend (Terminal 1)
```bash
cd server
npm run dev
```

**Expected output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api
```

- [ ] Backend started without errors
- [ ] MongoDB connection successful
- [ ] Server listening on port 5000

### Frontend (Terminal 2)
```bash
cd client
npm start
```

**Expected output:**
```
Compiled successfully!
webpack compiled with 0 warnings
```

- [ ] Frontend compiled successfully
- [ ] Browser opened automatically
- [ ] No compilation errors

## Testing the App

### Visual Checks
- [ ] Modern UI with gradients is visible
- [ ] Animated background with floating orbs
- [ ] Login/Signup page looks styled (not plain HTML)
- [ ] Sidebar has gradient active states
- [ ] Buttons have gradient backgrounds
- [ ] Theme toggle works (light/dark mode)

### Functionality Checks
- [ ] Can create new account (signup)
- [ ] Can login with created account
- [ ] Dashboard shows welcome message
- [ ] Can navigate between pages
- [ ] Upload page has drag-drop area
- [ ] No console errors (F12)

## If Something's Wrong

### Backend Issues
```bash
# Check if running
curl http://localhost:5000/api/health

# Should return: {"status":"OK","message":"Server is running","mongodb":"Connected"}
```

### Frontend Issues
```bash
# Clear and reinstall
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

### Database Issues
- Check MongoDB Atlas dashboard
- Verify connection string format
- Test connection with MongoDB Compass

### Still Not Working?
See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for detailed solutions.

## Success Indicators

✅ **Backend Ready:**
- MongoDB connected message
- Server running message
- No error logs

✅ **Frontend Ready:**
- Compiled successfully
- Browser opened
- Modern UI visible
- No console errors

✅ **App Working:**
- Can signup/login
- Dashboard loads
- Navigation works
- Theme toggle works

## Quick Test

1. Open http://localhost:3000
2. Click "Sign Up"
3. Fill form and submit
4. Should redirect to dashboard
5. See welcome message with your name

If all above works: **🎉 You're ready to go!**

## Production Deployment Checklist

- [ ] Change JWT_SECRET to strong random string
- [ ] Update CORS origins in server.js
- [ ] Set NODE_ENV=production
- [ ] Add rate limiting
- [ ] Enable HTTPS
- [ ] Set up proper error logging
- [ ] Configure file size limits
- [ ] Add input validation
- [ ] Set up backup strategy
- [ ] Configure CDN for static files
- [ ] Add monitoring (e.g., Sentry)
- [ ] Set up CI/CD pipeline

---

**Need Help?** Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) or [START.md](START.md)
