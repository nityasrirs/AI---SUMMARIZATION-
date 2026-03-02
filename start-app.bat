@echo off
echo ╔══════════════════════════════════════════════════════════════╗
echo ║     AI RESEARCH PAPER SUMMARIZER - STARTING APPLICATION      ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Starting Backend Server...
echo.
cd server
start cmd /k "npm run dev"
timeout /t 5
echo.
echo 🎨 Starting Frontend Application...
echo.
cd ..\client
start cmd /k "npm start"
echo.
echo ✅ Both servers are starting!
echo.
echo 📝 Backend will run on: http://localhost:5000
echo 🌐 Frontend will open at: http://localhost:3000
echo.
echo Press any key to exit this window...
pause > nul
