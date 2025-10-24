@echo off
echo 🪙 Coin Craze Game - Quick Start
echo ================================

echo.
echo Option 1: Run with Maven (if installed)
echo --------------------------------------
echo mvn clean package
echo mvn jetty:run
echo.

echo Option 2: Run with simple HTTP server
echo -------------------------------------
echo 1. Navigate to src\main\webapp directory
echo 2. Run: python -m http.server 8000
echo 3. Open: http://localhost:8000
echo.

echo Option 3: Open directly in browser
echo ----------------------------------
echo 1. Navigate to src\main\webapp directory
echo 2. Double-click index.html
echo.

echo Game Features:
echo - Click piggy bank or press SPACE to earn coins
echo - Buy upgrades to automate earning
echo - Progress from Piggy Bank to National Mint
echo - Auto-saves every 30 seconds
echo.

pause
