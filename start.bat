@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo   Quotes Platform - Local Development
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed
    echo Please install npm
    pause
    exit /b 1
)

echo [OK] Prerequisites check passed
echo.

REM Backend setup
echo [BACKEND] Setting up Backend...
cd backend

REM Check if .env exists
if not exist .env (
    echo [WARN] Creating .env from .env.example
    copy .env.example .env
    echo [INFO] Please edit backend\.env with your database credentials
)

REM Install dependencies
echo [BACKEND] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
)

REM Build TypeScript
echo [BACKEND] Building TypeScript...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build backend
    pause
    exit /b 1
)

REM Run migrations
echo [BACKEND] Running database migrations...
call npm run migrate
if %errorlevel% neq 0 (
    echo [WARN] Migration failed - database might not be running
    echo [INFO] Please ensure PostgreSQL is running and configured
)

REM Start backend in background
echo [BACKEND] Starting server...
start "Quotes Backend" cmd /c "npm run dev"

cd ..

REM Frontend setup
echo.
echo [FRONTEND] Setting up Frontend...
cd frontend

REM Check if .env exists
if not exist .env (
    echo [WARN] Creating .env from .env.example
    copy .env.example .env
)

REM Install dependencies
echo [FRONTEND] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
)

REM Start frontend in background
echo [FRONTEND] Starting server...
start "Quotes Frontend" cmd /c "npm run dev"

cd ..

echo.
echo ========================================
echo   Quotes Platform is starting...
echo ========================================
echo.
echo [SERVICES]
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:5173
echo   API Docs: http://localhost:5000/api/health
echo.
echo [DOCUMENTATION]
echo   README.md - Project overview
echo   DEPLOYMENT.md - Deployment guide
echo.
echo [INFO] Both services are starting in separate windows
echo [INFO] Close the windows to stop the services
echo.
pause
