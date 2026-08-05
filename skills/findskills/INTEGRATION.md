# FindSkills Integration Guide

This guide explains how to integrate the `/findskills` skill into Claude Code.

## Quick Start

### 1. Install Firecrawl

```bash
# In the skill directory
npm install

# Or in your project root
npm install firecrawl
```

### 2. Make Executable

```bash
chmod +x ~/.claude/skills/findskills/findskills.js
```

### 3. Set API Key (Optional)

```bash
# Add to your shell profile (.bashrc, .zshrc, etc.)
export FIRECRAWL_API_KEY="your-api-key-from-firecrawl.dev"
```

## Integration Paths

### Option 1: Direct Claude Code Skills Integration

Place in your Claude Code skills directory:

```bash
# Linux/Mac
cp -r findskills ~/.claude/skills/

# Windows (PowerShell)
Copy-Item -Recurse findskills $env:APPDATA\.claude\skills\
```

Then use in Claude Code:

```
/findskills https://example.com
```

### Option 2: Project-Specific Skills

Add to `.claude/skills/` in your project:

```bash
mkdir -p .claude/skills
cp -r skills/findskills .claude/skills/
```

### Option 3: Programmatic Integration

Import in your own scripts:

```javascript
import { analyzeWebsite } from './findskills.js';

const report = await analyzeWebsite('https://example.com', 'standard');
```

## Claude Code Configuration

Add to your `.claude/settings.json` to enable the skill:

```json
{
  "skills": {
    "findskills": {
      "enabled": true,
      "path": "~/.claude/skills/findskills",
      "triggers": [
        "findskills",
        "analyze website design",
        "web design analysis"
      ]
    }
  },
  "permissions": {
    "findskills": {
      "network": "allow",
      "shell": "allow"
    }
  }
}
```

## Claude Code Skill Invocation

### Via Chat

```
/findskills https://vercel.com

Analyze this website's design: https://stripe.com

Show me the design patterns used in this site: https://example.com
```

### Via Command

```bash
claude /findskills https://example.com standard
```

### Programmatically

```bash
# Using Claude Code as a library
import { invokeSkill } from '@anthropic-ai/claude-code';

await invokeSkill('findskills', { 
  url: 'https://example.com',
  depth: 'standard' 
});
```

## Environment Setup

### Required Variables

```bash
# Optional: Firecrawl API key for full features
FIRECRAWL_API_KEY="sk-..."

# Optional: Custom output directory
FINDSKILLS_OUTPUT="./design-reports"

# Optional: Request timeout in seconds
FINDSKILLS_TIMEOUT="60"
```

### Supported Node Versions

- Node.js 18+
- Node.js 20+ (Recommended)
- Node.js 22+ (Latest)

## Development Setup

### Install Dependencies

```bash
cd skills/findskills
npm install
```

### Run Locally

```bash
# Quick test
npm run example

# Custom URL
node findskills.js https://your-site.com standard

# Deep analysis
node findskills.js https://your-site.com deep
```

### Run Tests

```bash
npm test
```

## Advanced Configuration

### Custom Analysis Prompt

Edit `findskills.js` and modify `ANALYSIS_PROMPT`:

```javascript
const ANALYSIS_PROMPT = `
Custom analysis instructions here...
`;
```

### Crawl Parameters

Adjust in `analyzeWebsite()` function:

```javascript
let crawlOptions = {
  pageOptions: {
    onlyMainContent: true,  // Extract main content only
    removeScripts: true,    // Remove script tags
    removeCss: false,       // Keep CSS for analysis
  },
  limit: 5,                 // Number of pages to crawl
  scrapeOptions: {
    formats: ["markdown"],  // Output format
  },
};
```

### Output Format

The skill generates markdown reports. To customize:

1. Edit `generateDesignAnalysis()` function
2. Modify the template format
3. Add custom sections as needed

## Troubleshooting

### Skill Not Found

```bash
# Check installation
ls ~/.claude/skills/findskills/

# Verify permissions
chmod +x ~/.claude/skills/findskills/findskills.js

# Restart Claude Code
```

### API Key Issues

```bash
# Set API key
export FIRECRAWL_API_KEY="your-key"

# Verify it's set
echo $FIRECRAWL_API_KEY
```

### Network Errors

```bash
# Check network connectivity
curl https://example.com

# Check proxy settings if behind corporate firewall
# Add proxy configuration to firecrawl initialization
```

### Out of Memory

For deep analysis on large sites:

```bash
# Increase Node.js memory
node --max-old-space-size=4096 findskills.js <url> deep
```

## Performance Optimization

### Fast Analysis

Use `quick` depth for initial exploration:

```bash
node findskills.js https://example.com quick
```

### Batch Analysis

Analyze multiple sites:

```bash
#!/bin/bash
for url in https://site1.com https://site2.com https://site3.com; do
  node findskills.js "$url" quick
done
```

### Parallel Processing

```javascript
const urls = ['https://site1.com', 'https://site2.com'];
await Promise.all(urls.map(url => analyzeWebsite(url, 'standard')));
```

## Security Considerations

### Safe Usage

✅ Do:
- Analyze public websites you own or have permission to analyze
- Use for learning and research
- Respect robots.txt and terms of service
- Attribute inspiration when using findings

❌ Don't:
- Analyze sites without permission
- Violate terms of service
- Use for exact copying
- Bypass security or authentication

### API Key Security

```bash
# Use environment variables, never hardcode
export FIRECRAWL_API_KEY="your-key"

# Or use .env file (with .gitignore)
echo "FIRECRAWL_API_KEY=your-key" > .env
```

## Integration with Claude Workflows

Use findskills in Claude workflows:

```javascript
// workflow.js
import { analyzeWebsite } from './skills/findskills/findskills.js';

export async function designAnalysisWorkflow(urls) {
  const analyses = await Promise.all(
    urls.map(url => analyzeWebsite(url, 'standard'))
  );
  
  return analyses;
}
```

## Extension Ideas

### Enhance findskills

1. **Multi-language Support**: Translate reports to different languages
2. **Comparison Tool**: Compare designs across multiple sites
3. **Component Export**: Export identified components as code
4. **Design Token Generation**: Generate design tokens/CSS variables
5. **Accessibility Report**: Detailed accessibility analysis
6. **Performance Metrics**: Analyze frontend performance
7. **SEO Analysis**: Extract SEO-related design patterns
8. **Mobile Analysis**: Specific mobile design analysis

### Integration Possibilities

- Figma plugin to import discovered components
- Storybook integration to generate component stories
- Design system generator
- Web scraper for component libraries
- Competitive analysis dashboard

## Support & Resources

- [Firecrawl Docs](https://www.firecrawl.dev/)
- [Claude Code Documentation](https://claude.ai/docs)
- [Web Design Patterns](https://www.nngroup.com/)

## License

MIT - Feel free to use and extend

---

**Questions?** Check the README.md or create an issue on GitHub.
