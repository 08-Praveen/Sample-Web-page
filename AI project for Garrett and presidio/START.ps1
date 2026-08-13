# Quick Start Script for JWT Auth System on Windows

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "JWT Authentication System - Quick Start" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version 2>$null
    Write-Host "[✓] Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please download and install Node.js from: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Navigate to script directory
Set-Location $PSScriptRoot

# Check and install backend dependencies
if (-not (Test-Path "backend\node_modules")) {
    Write-Host "[INFO] Installing backend dependencies..." -ForegroundColor Yellow
    Push-Location backend
    npm install
    Pop-Location
    Write-Host "[✓] Backend dependencies installed" -ForegroundColor Green
    Write-Host ""
}

# Check and install frontend dependencies
if (-not (Test-Path "frontend\node_modules")) {
    Write-Host "[INFO] Installing frontend dependencies..." -ForegroundColor Yellow
    Push-Location frontend
    npm install
    Pop-Location
    Write-Host "[✓] Frontend dependencies installed" -ForegroundColor Green
    Write-Host ""
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Starting Services" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Opening Backend Console..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Note:" -ForegroundColor Cyan
Write-Host "  - Backend will open in a new window" -ForegroundColor Gray
Write-Host "  - Frontend will start in THIS window" -ForegroundColor Gray
Write-Host ""
Write-Host "Once both servers are running, open: http://localhost:5173" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to continue"

# Start backend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm start"

# Wait for backend to start
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Starting Frontend..." -ForegroundColor Yellow
Write-Host ""

# Start frontend
Push-Location frontend
npm run dev
Pop-Location
