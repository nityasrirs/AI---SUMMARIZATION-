@echo off
echo ╔══════════════════════════════════════════════════════════════╗
echo ║           TESTING MONGODB CONNECTION AND USER CREATION       ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
cd server
node test-db.js
echo.
echo Press any key to exit...
pause > nul
