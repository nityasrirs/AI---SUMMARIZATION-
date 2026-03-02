@echo off
echo ╔══════════════════════════════════════════════════════════════╗
echo ║        AI RESEARCH PAPER SUMMARIZER - COMPLETE STARTUP       ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 📋 This will start BOTH backend and frontend servers
echo.
echo ⚠️  IMPORTANT: Make sure MongoDB Atlas IP is whitelisted!
echo    Go to: https://cloud.mongodb.com
echo    Network Access → Add IP → 0.0.0.0/0
echo    Wait 5 minutes after adding!
echo.
pause
echo.
echo 🔧 Step 1: Installing backend dependencies...
cd server
call npm install
echo.
echo 🚀 Step 2: Starting backend server...
start "Backend Server" cmd /k "npm run dev"
echo ✅ Backend server starting in new window...
echo    Wait for: MongoDB connected successfully
echo.
timeout /t 5
echo.
echo 🔧 Step 3: Installing frontend dependencies...
cd ..\client
call npm install
echo.
echo 🎨 Step 4: Starting frontend...
start "Frontend Server" cmd /k "npm start"
echo ✅ Frontend starting in new window...
echo    Browser will open automatically
echo.
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    SERVERS STARTED!                          ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 📝 You should now have 3 windows open:
echo    1. This window (you can close it)
echo    2. Backend Server (keep running)
echo    3. Frontend Server (keep running)
echo.
echo 🌐 Open browser at: http://localhost:3000
echo.
echo ✅ Backend should show: MongoDB connected successfully
echo ✅ Frontend should open browser automatically
echo.
echo 🐛 If signup fails:
echo    1. Check backend window for errors
echo    2. Wait 5 minutes if you just whitelisted IP
echo    3. Try a different email address
echo.
echo Press any key to close this window...
pause > nul
