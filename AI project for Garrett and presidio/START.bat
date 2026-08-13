@echo off
REM Quick Start Script for JWT Auth System on Windows

echo.
echo =========================================
echo JWT Authentication System - Quick Start
echo =========================================
echo.
echo This script will start both frontend and backend servers.
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [✓] Node.js is installed
echo.

REM Navigate to project directory
cd /d "%~dp0"

REM Check if backend dependencies are installed
if not exist "backend\node_modules\" (
    echo [INFO] Installing backend dependencies...
    cd backend
    call npm install
    cd ..
    echo [✓] Backend dependencies installed
    echo.
)

REM Check if frontend dependencies are installed
if not exist "frontend\node_modules\" (
    echo [INFO] Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
    echo [✓] Frontend dependencies installed
    echo.
)

echo =========================================
echo Starting Services
echo =========================================
echo.
echo Opening Backend Console...
echo.
echo Note: A new window will open for the backend server
echo       The frontend will start in THIS window
echo.
pause

REM Start backend in new window
start cmd /k "cd backend && npm start"

REM Give backend time to start
timeout /t 3 /nobreak

REM Start frontend in current window
echo.
echo Starting Frontend...
echo.
cd frontend
call npm run dev

pause
