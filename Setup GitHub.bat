@echo off
echo.
echo ========================================
echo    QuizMaster - GitHub Setup Helper
echo ========================================
echo.
echo This script will help you push QuizMaster to GitHub
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Git is not installed!
    echo Please download Git from: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo ✓ Git is installed
echo.

REM Check if already initialized
if exist ".git" (
    echo ✓ Git repository already initialized
    echo.
) else (
    echo Initializing Git repository...
    git init
    if errorlevel 1 (
        echo [ERROR] Failed to initialize git repository
        pause
        exit /b 1
    )
    echo ✓ Git repository initialized
    echo.
)

echo Adding files to git...
git add .
if errorlevel 1 (
    echo [ERROR] Failed to add files
    pause
    exit /b 1
)
echo ✓ Files added
echo.

echo Creating initial commit...
git commit -m "Initial commit: QuizMaster v1.0 with Question Review feature"
if errorlevel 1 (
    echo Note: Either commit was created or no changes to commit
)
echo.

echo ========================================
echo    IMPORTANT - READ CAREFULLY!
echo ========================================
echo.
echo NEXT STEPS:
echo.
echo 1. Go to https://github.com and log in
echo.
echo 2. Click the "+" icon (top right) and select "New repository"
echo.
echo 3. Repository name: quiz-master
echo    Description: Modern online quiz platform
echo    Make it Public or Private
echo    DO NOT check "Initialize with README"
echo.
echo 4. Click "Create repository"
echo.
echo 5. Copy the repository URL (it looks like):
echo    https://github.com/YOUR-USERNAME/quiz-master.git
echo.
echo 6. Come back here and run:
echo    git remote add origin YOUR-COPIED-URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo ========================================
echo.
echo Quick reference saved in GITHUB_GUIDE.md
echo.
pause
