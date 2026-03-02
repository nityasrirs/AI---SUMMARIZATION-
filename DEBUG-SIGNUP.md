# 🐛 Debug Signup Issue

## Current Issue
Signup is failing with "Signup failed" error. User data is not being saved to MongoDB.

## Step-by-Step Debugging

### Step 1: Test MongoDB Connection

Run this command in the `server` directory:

```bash
cd server
node test-db.js
```

**Expected Output:**
```
🧪 Testing MongoDB Connection and User Creation

1️⃣ Connecting to MongoDB...
URI: mongodb+srv://username:****@cluster.mongodb.net/ai-paper-summarizer
✅ MongoDB connected successfully

2️⃣ Database Info:
Database name: ai-paper-summarizer
Connection state: 1

3️⃣ Creating test user...
✅ User created successfully!
User ID: 65abc123...
Name: Test User
Email: test1234567890@example.com
Password hashed: $2a$10$...

4️⃣ Finding user in database...
✅ User found in database!
Found user ID: 65abc123...

5️⃣ Counting total users...
✅ Total users in database: 1

6️⃣ Testing password comparison...
Password match: ✅ Yes

7️⃣ Cleaning up test user...
✅ Test user deleted

🎉 All tests passed! Database is working correctly.
```

**If tests pass:** MongoDB is working! Continue to Step 2.

**If tests fail:** See "MongoDB Troubleshooting" section below.

---

### Step 2: Check Backend Server Logs

When you try to signup, check the backend terminal for logs:

**Expected logs:**
```
📝 Signup attempt: { name: 'Nityasri', email: 'rsnityasri@gmail.com' }
✅ User created successfully: 65abc123...
```

**If you see errors:**

**Error: "Missing required fields"**
```
❌ Missing required fields
```
**Fix:** Ensure all fields (name, email, password) are filled in the form.

**Error: "Email already registered"**
```
❌ Email already exists: rsnityasri@gmail.com
```
**Fix:** Use a different email or delete the existing user from MongoDB.

**Error: "Password too short"**
```
❌ Password too short
```
**Fix:** Use a password with at least 6 characters.

**Error: MongoDB connection**
```
❌ Signup error: MongoServerError: ...
```
**Fix:** Check MongoDB connection (see Step 1).

---

### Step 3: Check Browser Console

Open browser console (F12) and look for errors:

**Network Tab:**
1. Click "Network" tab
2. Try signup again
3. Look for the POST request to `/api/auth/signup`
4. Click on it and check:
   - **Status:** Should be 201 (success) or 400/500 (error)
   - **Response:** Shows the error message
   - **Request Payload:** Shows what data was sent

**Console Tab:**
Look for any JavaScript errors or network errors.

---

### Step 4: Verify Environment Variables

Check `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-paper-summarizer?retryWrites=true&w=majority
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_api_key
NODE_ENV=development
```

**Important:**
- ✅ Database name is included: `/ai-paper-summarizer`
- ✅ No spaces in the URI
- ✅ Password is URL encoded if it has special characters
- ✅ JWT_SECRET is set (any random string)

---

### Step 5: Restart Backend Server

After making any changes:

```bash
# Stop the server (Ctrl+C)
cd server
npm run dev
```

Wait for:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

---

## MongoDB Troubleshooting

### Issue: Connection Timeout

**Error:**
```
MongoServerError: connection timed out
```

**Fix:**
1. Go to MongoDB Atlas dashboard
2. Click "Network Access" in left sidebar
3. Click "Add IP Address"
4. Click "Allow Access from Anywhere" (0.0.0.0/0)
5. Click "Confirm"
6. Wait 2-3 minutes for changes to apply

---

### Issue: Authentication Failed

**Error:**
```
MongoServerError: Authentication failed
```

**Fix:**
1. Go to MongoDB Atlas dashboard
2. Click "Database Access" in left sidebar
3. Check your database user credentials
4. Ensure password matches the one in `.env`
5. If password has special characters, URL encode them:
   - `@` → `%40`
   - `#` → `%23`
   - `$` → `%24`
   - `%` → `%25`
   - `&` → `%26`

---

### Issue: Database Not Found

**Error:**
```
Database name: test (should be ai-paper-summarizer)
```

**Fix:**
Update your MongoDB URI to include the database name:
```
mongodb+srv://user:pass@cluster.mongodb.net/ai-paper-summarizer?retryWrites=true&w=majority
                                                    ↑ Add this
```

---

## Quick Fixes

### Fix 1: Clear Existing User

If email is already registered:

```bash
# Connect to MongoDB and delete user
cd server
node -e "
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  await User.deleteOne({ email: 'rsnityasri@gmail.com' });
  console.log('User deleted');
  process.exit(0);
});
"
```

---

### Fix 2: Reset Database

If you want to start fresh:

```bash
cd server
node -e "
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  await User.deleteMany({});
  console.log('All users deleted');
  process.exit(0);
});
"
```

---

### Fix 3: Reinstall Dependencies

If there are module issues:

```bash
cd server
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## Verification Checklist

Before trying signup again:

- [ ] Backend server is running
- [ ] MongoDB connection successful (see green checkmark)
- [ ] No errors in backend terminal
- [ ] Browser console has no errors
- [ ] Using unique email address
- [ ] Password is at least 6 characters
- [ ] All form fields are filled

---

## Test Signup Flow

1. **Open browser:** http://localhost:3000
2. **Fill signup form:**
   - Name: Test User
   - Email: test@example.com (use unique email)
   - Password: test123456
3. **Click:** 🚀 Sign Up
4. **Watch backend terminal for logs:**
   ```
   📝 Signup attempt: { name: 'Test User', email: 'test@example.com' }
   ✅ User created successfully: 65abc123...
   ```
5. **Should redirect to dashboard**

---

## Success Indicators

✅ **Backend Terminal:**
```
📝 Signup attempt: { name: '...', email: '...' }
✅ User created successfully: 65abc123...
```

✅ **Browser:**
- Success toast notification appears
- Redirects to dashboard
- Shows "Welcome back, [Name]!"

✅ **MongoDB:**
- User appears in database
- Password is hashed
- createdAt timestamp is set

---

## Still Not Working?

### Get Detailed Logs

Add this to `server/server.js` after the middleware section:

```javascript
// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});
```

This will log every request to the backend.

---

### Check MongoDB Atlas

1. Go to MongoDB Atlas dashboard
2. Click "Browse Collections"
3. Find "ai-paper-summarizer" database
4. Check "users" collection
5. See if users are being created

---

### Contact Support

If nothing works, provide:
1. Backend terminal output
2. Browser console errors
3. MongoDB URI format (hide password)
4. Output of `node test-db.js`

---

## Common Solutions Summary

| Issue | Solution |
|-------|----------|
| Connection timeout | Whitelist IP 0.0.0.0/0 in MongoDB Atlas |
| Authentication failed | Check username/password in .env |
| Email already exists | Use different email or delete user |
| Password too short | Use 6+ characters |
| Module not found | Run `npm install` |
| Port in use | Change PORT in .env |

---

Good luck! 🍀
