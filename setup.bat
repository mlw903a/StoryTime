@echo off
REM StoryTime Web App Setup Script for Windows
REM This script helps set up the StoryTime interactive book application

echo 📚 StoryTime Web App Setup
echo ==========================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    echo Required version: 18 or higher
    pause
    exit /b 1
)

echo ✅ Node.js detected
node --version

REM Check if npm is available
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not available!
    echo Please ensure npm is installed with Node.js
    pause
    exit /b 1
)

echo ✅ npm detected
npm --version
echo.

REM Install dependencies
echo 📦 Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully
echo.

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo ⚙️  Creating environment configuration...
    copy env.example .env >nul
    echo ✅ Created .env file from template
    echo 📝 Please edit .env file with your actual configuration values
) else (
    echo ✅ .env file already exists
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo Next steps:
echo 1. Edit .env file with your configuration:
echo    - Stripe keys (for payments)
echo    - Mailchimp API key (for email subscriptions)
echo    - Database URL (for production)
echo.
echo 2. Start the development server:
echo    npm run dev
echo.
echo 3. Open your browser to:
echo    http://localhost:5000
echo.
echo 📚 Enjoy reading with StoryTime!
pause

