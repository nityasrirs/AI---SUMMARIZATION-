# 🚀 Start Application (No Database Required!)

## ✅ Your app now uses JSON file storage - NO MongoDB needed!

### Step 1: Install Dependencies

```bash
cd server
npm install
```

### Step 2: Start Backend

```bash
npm run dev
```

**You will see:**
```
✅ JSON File Storage initialized
📁 Data will be stored in server/db/ folder
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api
💾 Using JSON file storage (no database needed)
```

### Step 3: Start Frontend (New Terminal)

```bash
cd client
npm start
```

**Browser opens at:** `http://localhost:3000`

---

## 🎉 That's It!

- ✅ No MongoDB setup needed
- ✅ No database configuration
- ✅ No IP whitelisting
- ✅ Works immediately!

All data is stored in:
- `server/db/users.json` - User accounts
- `server/db/papers.json` - Uploaded papers

---

## 📝 Test Signup

1. Go to `http://localhost:3000`
2. Fill signup form
3. Click "🚀 Sign Up"
4. Success! Redirects to dashboard

---

## 💾 Data Storage

Your data is stored locally in JSON files:

**server/db/users.json:**
```json
[
  {
    "id": "1234567890",
    "name": "Test User",
    "email": "test@example.com",
    "password": "$2a$10$...",
    "profilePicture": "",
    "createdAt": "2026-03-01T..."
  }
]
```

**server/db/papers.json:**
```json
[
  {
    "id": "1234567891",
    "userId": "1234567890",
    "paperTitle": "Research Paper.pdf",
    "fileName": "paper.pdf",
    "filePath": "uploads/...",
    "fileSize": 1234567,
    "uploadDate": "2026-03-01T...",
    "processed": true,
    "summary": { ... },
    "keywords": [...],
    "confidenceScore": 92
  }
]
```

---

## ✅ All Features Work:

- ✅ Signup/Login
- ✅ Upload PDFs
- ✅ Generate summaries
- ✅ View summaries
- ✅ Compare papers
- ✅ History
- ✅ Profile
- ✅ Dark/Light mode

---

**No database setup required! Just run and use!** 🎉
