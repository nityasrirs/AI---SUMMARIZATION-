@echo off
echo ╔══════════════════════════════════════════════════════════════╗
echo ║              DIAGNOSING SIGNUP ISSUE                         ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 📋 Running diagnostics...
echo.

echo 1️⃣ Testing Backend API...
node fix-signup.js
echo.

echo 2️⃣ Testing Database Connection...
cd server
node test-db.js
cd ..
echo.

echo ✅ Diagnostics complete!
echo.
echo 📝 Next steps:
echo    1. Check the output above for errors
echo    2. If backend is not running: cd server ^&^& npm run dev
echo    3. If MongoDB connection fails: Check MongoDB Atlas IP whitelist
echo    4. If email already exists: Use a different email
echo.
pause
