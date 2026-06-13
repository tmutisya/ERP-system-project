@echo off
REM ERP System Installation and Setup Script for Windows

echo.
echo ============================================
echo ERP System - Installation Script (Windows)
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install Node.js v14 or higher.
    pause
    exit /b 1
)

echo + Node.js version:
node --version
echo.
echo + npm version:
npm --version
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo X Failed to install dependencies
    pause
    exit /b 1
)

echo + Dependencies installed successfully
echo.

REM Check if .env exists
if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo + .env file created
) else (
    echo + .env file already exists
)

echo.
echo ============================================
echo Installation Complete!
echo ============================================
echo.
echo Next steps:
echo 1. Update .env file with your MongoDB connection string
echo 2. Start the server: npm start
echo 3. Seed demo data (optional): npm run seed
echo.
echo API will be available at: http://localhost:5000
echo API docs: http://localhost:5000/api
echo.
pause
