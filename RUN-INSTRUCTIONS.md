# 🚀 How to Run the Application

## Method 1: Automatic Start (Windows)

Double-click `start-app.bat` - This will open two terminal windows automatically.

## Method 2: Manual Start (Recommended)

### Step 1: Start Backend Server

Open **Terminal 1** (Command Prompt or PowerShell):

```bash
cd server
npm run dev
```

**Expected Output:**
```
> ai-paper-summarizer-backend@1.0.0 dev
> nodemon server.js

[nodemon] 3.0.1
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,json
[nodemon] starting `node server.js`
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api
```

✅ **Success Indicators:**
- ✅ MongoDB connected successfully
- ✅ Server running on port 5000
- ✅ No error messages

❌ **If you see errors:**
- MongoDB connection error → Check your MongoDB URI in `server/.env`
- Port already in use → Change PORT to 5001 in `server/.env`
- Module not found → Run `npm install` first

---

### Step 2: Start Frontend Application

Open **Terminal 2** (New terminal window):

```bash
cd client
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view ai-paper-summarizer-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled with 0 warnings
```

✅ **Success Indicators:**
- ✅ Compiled successfully
- ✅ Browser opens automatically
- ✅ No compilation errors

❌ **If you see errors:**
- Compilation failed → Run `npm install` first
- Port 3000 in use → It will ask to use port 3001 (press Y)

---

## What You'll See in the Browser

### 1. Login/Signup Page (First Screen)

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  🌈 Animated Gradient Background                       │
│  (Blue → Purple → Pink with floating orbs)             │
│                                                         │
│         ┌───────────────────────────────┐              │
│         │                               │              │
│         │         🤖                    │              │
│         │                               │              │
│         │      Sign Up                  │  ← Gradient  │
│         │   (Blue→Purple Text)          │              │
│         │                               │              │
│         │  Create your account to       │              │
│         │  get started                  │              │
│         │                               │              │
│         │  ┌─────────────────────────┐  │              │
│         │  │ Name                    │  │              │
│         │  │ [Enter your name]       │  │              │
│         │  └─────────────────────────┘  │              │
│         │                               │              │
│         │  ┌─────────────────────────┐  │              │
│         │  │ Email                   │  │              │
│         │  │ [Enter your email]      │  │              │
│         │  └─────────────────────────┘  │              │
│         │                               │              │
│         │  ┌─────────────────────────┐  │              │
│         │  │ Password                │  │              │
│         │  │ [Create password]       │  │              │
│         │  └─────────────────────────┘  │              │
│         │                               │              │
│         │  ┌─────────────────────────┐  │              │
│         │  │   🚀 Sign Up            │  │ ← Gradient   │
│         │  │   (Blue→Purple Button)  │  │   Button     │
│         │  └─────────────────────────┘  │              │
│         │                               │              │
│         │  Already have an account?     │              │
│         │  Login                        │              │
│         │                               │              │
│         └───────────────────────────────┘              │
│         Glassmorphism Card                             │
│         (Semi-transparent with blur)                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Visual Features:**
- ✨ Animated gradient background
- 🔮 Floating orbs moving smoothly
- 💎 Glassmorphism card (frosted glass effect)
- 🎨 Gradient text (blue to purple)
- 🎯 Gradient button with hover effect
- 🌊 Smooth animations on load

---

### 2. Dashboard (After Login)

```
┌─────────────────────────────────────────────────────────┐
│ Sidebar │ Main Content Area                            │
├─────────┼──────────────────────────────────────────────┤
│         │                                              │
│ 🤖 AI   │  Welcome back, [Your Name]!                 │
│ Summar  │  Here's your research paper summary overview│
│ izer    │                                              │
│         │  ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│ 📊 Dash │  │ 📄       │ │ ✅       │ │ 📈       │    │
│ board   │  │ Total    │ │ Processed│ │ This     │    │
│ ────────│  │ Papers   │ │          │ │ Month    │    │
│ 📤 Upld │  │   [0]    │ │   [0]    │ │   [0]    │    │
│ Paper   │  └──────────┘ └──────────┘ └──────────┘    │
│         │  Gradient Cards with Hover Effects          │
│ 📄 Docs │                                              │
│         │  Recent Papers                               │
│ 🔄 Comp │  ┌────────────────────────────────────────┐ │
│ are     │  │ 📚 No papers uploaded yet              │ │
│         │  │ Upload your first research paper to    │ │
│ 🕐 Hist │  │ get started!                           │ │
│ ory     │  └────────────────────────────────────────┘ │
│         │                                              │
│ 👤 Prof │                                              │
│ ile     │                                              │
│         │                                              │
│ ⚙️ Sett │                                              │
│ ings   │                                              │
│         │                                              │
│ ────────│                                              │
│ 🌙 Dark │                                              │
│ Mode    │                                              │
└─────────┴──────────────────────────────────────────────┘
```

**Visual Features:**
- 🎨 Gradient sidebar with active states
- 📊 Stat cards with gradient backgrounds
- ✨ Hover effects (cards lift up)
- 🌈 Gradient numbers and icons
- 🎭 Smooth page transitions

---

### 3. Upload Page

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  Upload Research Paper                                  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ Paper Title (Optional)                          │   │
│  │ [Enter paper title]                             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                                                 │   │
│  │                    📤                           │   │
│  │                                                 │   │
│  │      Drag and drop your PDF here, or           │   │
│  │                                                 │   │
│  │         ┌─────────────────────┐                │   │
│  │         │  📁 Browse Files    │  ← Gradient    │   │
│  │         └─────────────────────┘                │   │
│  │                                                 │   │
│  │  When you drag a file:                         │   │
│  │  • Border turns blue                           │   │
│  │  • Background glows                            │   │
│  │  • Card scales up                              │   │
│  │                                                 │   │
│  │  After selecting:                              │   │
│  │  ┌───────────────────────────────────────────┐ │   │
│  │  │ ✅ report.pdf                             │ │   │
│  │  │ 2.5 MB                                    │ │   │
│  │  └───────────────────────────────────────────┘ │   │
│  │  Green gradient success card                   │   │
│  │                                                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │         🚀 Upload Paper                         │   │
│  │         (Gradient Button)                       │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Interactive Features:**
- 🎯 Drag & drop with visual feedback
- 📤 Scale animation on drag
- ✅ Success card with green gradient
- 🚀 Gradient upload button
- 💫 Smooth transitions

---

### 4. Documents Page (After Upload)

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  My Documents                                           │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ 📄        🗑️ │  │ 📄        🗑️ │  │ 📄        🗑️ │ │
│  │              │  │              │  │              │ │
│  │ report.pdf   │  │ paper2.pdf   │  │ paper3.pdf   │ │
│  │ 7/02/2024    │  │ 6/02/2024    │  │ 5/02/2024    │ │
│  │              │  │              │  │              │ │
│  │ ┌──────────┐ │  │ ┌──────────┐ │  │ ┌──────────┐ │ │
│  │ │✨Generate│ │  │ │👁️ View   │ │  │ │👁️ View   │ │ │
│  │ │ Summary  │ │  │ │ Summary  │ │  │ │ Summary  │ │ │
│  │ └──────────┘ │  │ └──────────┘ │  │ └──────────┘ │ │
│  │ Blue→Purple  │  │ Green Grad   │  │ Green Grad   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│  Hover: Lifts up   Hover: Lifts up   Hover: Lifts up  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Interactive Features:**
- 🎴 Card grid layout
- 🎭 Hover effects (lift + scale)
- 🎨 Gradient buttons
- 🗑️ Delete with hover effect
- ✨ Generate button (blue→purple)
- 👁️ View button (green gradient)

---

## Testing the Summary Feature

### Step-by-Step:

1. **Upload a PDF:**
   - Go to "Upload Paper" in sidebar
   - Drag & drop a PDF or click "Browse Files"
   - Click "🚀 Upload Paper"
   - Wait for success message

2. **Generate Summary:**
   - Go to "Documents" in sidebar
   - Find your uploaded paper
   - Click "✨ Generate Summary" button
   - Wait 10-30 seconds (processing time)

3. **View Results:**
   - Button changes to "👁️ View Summary"
   - Click to see the summary
   - See sections: Introduction, Methodology, Results, Conclusion
   - See keywords and confidence score

---

## Expected Processing Time

- **Upload**: 1-2 seconds
- **Summary Generation**: 10-30 seconds (depends on PDF size)
- **View Summary**: Instant

---

## Troubleshooting Summary Generation

### If "Failed to generate summary" appears:

**Check Backend Terminal (Terminal 1):**

Look for error messages like:
```
❌ Gemini API Error: ...
❌ PDF extraction error: ...
❌ Error: ...
```

**Common Issues:**

1. **Gemini API Key Invalid:**
   ```
   Error: API key not valid
   ```
   **Fix:** Check your API key in `server/.env`

2. **PDF Extraction Failed:**
   ```
   Error: Failed to extract text from PDF
   ```
   **Fix:** Ensure PDF is not encrypted or corrupted

3. **MongoDB Error:**
   ```
   Error: Paper not found
   ```
   **Fix:** Check MongoDB connection

4. **Rate Limit:**
   ```
   Error: Resource exhausted
   ```
   **Fix:** Wait a few minutes, Gemini has rate limits

---

## Visual Checklist

When everything is working, you should see:

✅ **Login/Signup Page:**
- [ ] Gradient background (blue→purple→pink)
- [ ] Floating animated orbs
- [ ] Glassmorphism card (frosted glass)
- [ ] Gradient heading text
- [ ] Gradient button
- [ ] Smooth animations

✅ **Dashboard:**
- [ ] Gradient sidebar
- [ ] Stat cards with gradients
- [ ] Hover effects work
- [ ] Welcome message shows your name
- [ ] Theme toggle works

✅ **Upload Page:**
- [ ] Drag-drop area visible
- [ ] Dashed border
- [ ] Gradient browse button
- [ ] File preview shows after selection
- [ ] Upload button is gradient

✅ **Documents Page:**
- [ ] Cards in grid layout
- [ ] Hover effects (lift up)
- [ ] Gradient buttons
- [ ] Delete button works
- [ ] Generate summary button visible

✅ **Summary View:**
- [ ] Section cards (Introduction, etc.)
- [ ] Keywords displayed
- [ ] Confidence score shown
- [ ] Gradient styling throughout

---

## Quick Commands Reference

```bash
# Start Backend
cd server
npm run dev

# Start Frontend (new terminal)
cd client
npm start

# Test Backend API
curl http://localhost:5000/api/health

# Check if MongoDB is connected
# Look for: ✅ MongoDB connected successfully

# Stop servers
# Press Ctrl+C in each terminal
```

---

## Success! 🎉

If you see:
- ✅ Modern gradient UI
- ✅ Animated background
- ✅ Can signup/login
- ✅ Can upload PDFs
- ✅ Can generate summaries

**You're all set!** Enjoy your AI Research Paper Summarizer! 🚀

---

Need help? Check:
- `TROUBLESHOOTING.md` for detailed solutions
- Backend terminal for error messages
- Browser console (F12) for frontend errors
