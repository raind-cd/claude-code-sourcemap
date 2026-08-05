@echo off
REM FindSkills Installation Script for Windows
REM Installs the findskills skill to Claude Code

setlocal enabledelayedexpansion

echo.
echo 🎨 FindSkills Installation
echo ==========================
echo.

REM Set the Claude skills directory
set "CLAUDE_SKILLS_DIR=%APPDATA%\.claude\skills"

REM Get the directory where the script is located
cd /d "%~dp0"
set "SCRIPT_DIR=%CD%"

echo 📦 Installing findskills...
echo From: %SCRIPT_DIR%
echo To:   %CLAUDE_SKILLS_DIR%\findskills
echo.

REM Create skills directory if it doesn't exist
if not exist "%CLAUDE_SKILLS_DIR%" (
    mkdir "%CLAUDE_SKILLS_DIR%"
)

REM Check if findskills already exists
if exist "%CLAUDE_SKILLS_DIR%\findskills" (
    echo ⚠️  FindSkills already installed at %CLAUDE_SKILLS_DIR%\findskills
    set /p overwrite="Do you want to overwrite it? (y/n) "
    if /i not "!overwrite!"=="y" (
        echo ❌ Installation cancelled
        exit /b 1
    )
    rmdir /s /q "%CLAUDE_SKILLS_DIR%\findskills"
)

REM Copy the skill
xcopy "%SCRIPT_DIR%" "%CLAUDE_SKILLS_DIR%\findskills" /E /I /Y

echo.
echo ✅ FindSkills installed successfully!
echo.
echo Installation Details:
echo   Location: %CLAUDE_SKILLS_DIR%\findskills
echo   Executable: findskills.js
echo.

REM Check for Firecrawl package
echo 📦 Checking dependencies...
cd /d "%CLAUDE_SKILLS_DIR%\findskills"
npm ls firecrawl >nul 2>&1

if errorlevel 1 (
    echo ⚠️  Firecrawl package not found
    set /p install_deps="Do you want to install dependencies? (y/n) "
    if /i "!install_deps!"=="y" (
        echo 📥 Installing dependencies...
        call npm install
        echo ✅ Dependencies installed
    )
) else (
    echo ✅ Firecrawl package found
)

echo.
echo 🚀 Next Steps:
echo.
echo 1. Optional: Set your Firecrawl API key
echo    set FIRECRAWL_API_KEY=your-api-key-here
echo.
echo 2. Test the installation
echo    node "%CLAUDE_SKILLS_DIR%\findskills\findskills.js" https://vercel.com quick
echo.
echo 3. Use in Claude Code
echo    /findskills https://example.com
echo.
echo 📚 For more info: type "%CLAUDE_SKILLS_DIR%\findskills\README.md"
echo.
echo Happy analyzing! 🎨
echo.

pause
