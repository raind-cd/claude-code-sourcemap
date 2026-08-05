#!/bin/bash

# FindSkills Installation Script
# Installs the findskills skill to Claude Code

set -e

echo "🎨 FindSkills Installation"
echo "=========================="
echo ""

# Detect OS
OS=$(uname -s)
case "$OS" in
    Darwin*)
        CLAUDE_SKILLS_DIR="$HOME/Library/Application Support/Claude/skills"
        ;;
    Linux*)
        CLAUDE_SKILLS_DIR="$HOME/.claude/skills"
        ;;
    MINGW*|MSYS*|CYGWIN*)
        CLAUDE_SKILLS_DIR="$APPDATA/.claude/skills"
        ;;
    *)
        echo "❌ Unknown OS: $OS"
        exit 1
        ;;
esac

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "📦 Installing findskills..."
echo "From: $SCRIPT_DIR"
echo "To:   $CLAUDE_SKILLS_DIR/findskills"
echo ""

# Create skills directory if it doesn't exist
mkdir -p "$CLAUDE_SKILLS_DIR"

# Copy findskills to Claude Code skills directory
if [ -d "$CLAUDE_SKILLS_DIR/findskills" ]; then
    echo "⚠️  FindSkills already installed at $CLAUDE_SKILLS_DIR/findskills"
    read -p "Do you want to overwrite it? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Installation cancelled"
        exit 1
    fi
    rm -rf "$CLAUDE_SKILLS_DIR/findskills"
fi

# Copy the skill
cp -r "$SCRIPT_DIR" "$CLAUDE_SKILLS_DIR/findskills"

# Make the script executable
chmod +x "$CLAUDE_SKILLS_DIR/findskills/findskills.js"

echo "✅ FindSkills installed successfully!"
echo ""
echo "Installation Details:"
echo "  Location: $CLAUDE_SKILLS_DIR/findskills"
echo "  Executable: findskills.js"
echo ""

# Check for Firecrawl package
echo "📦 Checking dependencies..."
if cd "$CLAUDE_SKILLS_DIR/findskills" && npm ls firecrawl > /dev/null 2>&1; then
    echo "✅ Firecrawl package found"
else
    echo "⚠️  Firecrawl package not found"
    read -p "Do you want to install dependencies? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "📥 Installing dependencies..."
        cd "$CLAUDE_SKILLS_DIR/findskills"
        npm install
        echo "✅ Dependencies installed"
    fi
fi

echo ""
echo "🚀 Next Steps:"
echo ""
echo "1. Optional: Set your Firecrawl API key"
echo "   export FIRECRAWL_API_KEY='your-api-key-here'"
echo ""
echo "2. Test the installation"
echo "   findskills https://vercel.com quick"
echo ""
echo "3. Use in Claude Code"
echo "   /findskills https://example.com"
echo ""
echo "📚 For more info: cat $CLAUDE_SKILLS_DIR/findskills/README.md"
echo ""
echo "Happy analyzing! 🎨"
