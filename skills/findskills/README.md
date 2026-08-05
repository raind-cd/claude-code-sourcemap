# FindSkills - Website Frontend Design Analyzer

A Claude Code skill that analyzes website frontend designs and provides detailed insights for implementation or cloning.

## Overview

`/findskills` is a powerful tool for understanding and documenting the frontend architecture of any website. It uses Firecrawl to crawl websites and extract their design patterns, component structure, styling approaches, and technology stack.

## Installation

### Option 1: Copy to Claude Code Skills Directory

```bash
# Copy the findskills directory to your Claude Code skills folder
cp -r findskills ~/.claude/skills/

# Make the script executable
chmod +x ~/.claude/skills/findskills/findskills.js
```

### Option 2: Use in This Project

The skill is ready to use directly from this repository:

```bash
cd skills/findskills
npm install  # if not already installed in parent
node findskills.js <url> [depth]
```

## Setup

### 1. Install Firecrawl Package

```bash
npm install firecrawl
```

### 2. Get Firecrawl API Key (Optional)

For advanced features, get an API key from [Firecrawl](https://www.firecrawl.dev/):

```bash
export FIRECRAWL_API_KEY="your-api-key-here"
```

## Usage

### Basic Usage

```bash
node findskills.js https://vercel.com
```

### With Analysis Depth

```bash
# Quick analysis (main page only)
node findskills.js https://vercel.com quick

# Standard analysis (5 pages, default)
node findskills.js https://vercel.com standard

# Deep analysis (up to 10 pages)
node findskills.js https://vercel.com deep
```

### In Claude Code CLI

Once installed in `~/.claude/skills/findskills/`, use in your Claude Code sessions:

```
/findskills https://example.com

What design system does this website use?

Analyze the component structure of https://website.com for deep implementation.
```

## Analysis Output

The skill generates a comprehensive report including:

### 1. **Design System Information**
- CSS frameworks (Tailwind, Bootstrap, Material Design, custom)
- Design tokens and theming
- Component library identification

### 2. **Visual Design**
- Color palette and usage patterns
- Typography system (fonts, sizes, weights, line heights)
- Spacing and layout grid
- Responsive breakpoints

### 3. **Component Catalog**
- Navigation and header designs
- Hero/featured sections
- Cards and content components
- Forms and inputs
- Buttons and interactive elements
- Modals and overlays
- Footer designs
- Custom or unique components

### 4. **Interactive Patterns**
- Hover and focus states
- Transitions and animations
- Micro-interactions
- Loading states
- Modal/drawer behaviors

### 5. **Technology Stack**
- Frontend framework (React, Vue, Svelte, etc.)
- Styling technology (CSS-in-JS, CSS Modules, Tailwind, SASS, etc.)
- Build tools and asset pipeline
- Performance optimizations

### 6. **Accessibility**
- Focus states and keyboard navigation
- ARIA attributes and patterns
- Color contrast and visual hierarchy

### 7. **Implementation Recommendations**
- Reusable design patterns
- Design system opportunities
- Performance optimization suggestions

## Example Output

```markdown
# Frontend Design Analysis Report

Website: https://vercel.com
Analysis Date: 2026-08-05

## Key Findings

### Primary Design Framework
- Modern CSS framework with custom design system
- Mobile-first responsive design approach

### Color Palette
- Primary: #000 (Black)
- Secondary: #FFF (White)
- Accent: Blue shades for interactive elements

### Typography
- Primary Font: Inter (system stack)
- Secondary Font: System fonts
- Font Sizes: 12px to 48px scale

### Component Library
- Navigation: Sticky header with hamburger menu
- Hero: Full-width image with text overlay
- Cards: Grid layout with hover effects
- Buttons: Multiple variants (primary, secondary, outlined)
- Forms: Clean input design with validation states

[... continues with detailed analysis ...]
```

## Use Cases

### 1. **Design Recreation**
Analyze a competitor's website to understand their design and build similar UI:

```
/findskills https://competitor.com
# Review the design report
# Implement using the same patterns
```

### 2. **Learning Design Patterns**
Understand how successful websites structure their UI:

```
/findskills https://stripe.com
# Study their design system
# Learn component patterns
# Understand responsive strategies
```

### 3. **Competitive Analysis**
Document design differences between sites:

```
/findskills https://site1.com
/findskills https://site2.com
# Compare design approaches
```

### 4. **Design System Documentation**
Extract design system information from existing sites:

```
/findskills https://your-company-site.com
# Use the report as basis for design system documentation
```

### 5. **Frontend Development Reference**
When building similar interfaces, use the analysis as reference:

```
/findskills https://modern-saas-platform.com
# Review component structure
# Implement similar components
# Apply same design patterns
```

## Features

✅ **Comprehensive Analysis**
- Extracts design system information
- Documents all component types
- Identifies interactive patterns
- Reports technology stack

✅ **Multiple Depth Levels**
- Quick: Summary of main design
- Standard: Complete component analysis
- Deep: Full extraction with all assets

✅ **Structured Output**
- Well-organized markdown reports
- Clear component documentation
- Implementation recommendations

✅ **Technology Detection**
- Identifies CSS frameworks
- Detects frontend frameworks
- Notes build tools and approaches

## Limitations

⚠️ **Know the Limitations**

1. **JavaScript-Heavy Sites**: Sites that load content via JavaScript after page load may require additional time or API key for full rendering

2. **Protected Content**: Cannot analyze authenticated pages or protected content

3. **Dynamic Content**: Real-time data and personalized content won't be captured

4. **Rate Limiting**: Respects website rate limits and robots.txt

5. **Terms of Service**: Always respect website terms of service and intellectual property

## Best Practices

1. **Get Permission**: For commercial sites or competitors, consider getting permission before detailed analysis

2. **Respect Terms of Service**: Follow website ToS regarding scraping and content extraction

3. **Use Responsibly**: This tool is for learning and analysis, not for unauthorized copying

4. **Document Attribution**: If using analysis to inform your design, credit inspiration appropriately

5. **Ethical Use**: Use for:
   - Learning and education
   - Legitimate competitive analysis
   - Design inspiration
   - Your own projects

   Avoid using for:
   - Exact copying without permission
   - Selling scraped content
   - Violating website terms of service

## Troubleshooting

### "FIRECRAWL_API_KEY not set"
```bash
# Set your API key
export FIRECRAWL_API_KEY="your-key-here"

# Or use without API key (limited features)
node findskills.js https://example.com
```

### "Connection timeout"
- Check your internet connection
- Website might be blocking automated access
- Try with `quick` depth level

### "No content extracted"
- Website may heavily rely on JavaScript
- Try with `--deep` for more thorough analysis
- Website might have robots.txt restrictions

## Configuration

### Environment Variables

```bash
# Firecrawl API Key (optional, for advanced features)
export FIRECRAWL_API_KEY="your-api-key"

# Custom output directory
export FINDSKILLS_OUTPUT="./reports"

# Timeout in seconds
export FINDSKILLS_TIMEOUT="30"
```

### Customization

Edit `findskills.js` to:
- Adjust crawl parameters
- Change analysis depth defaults
- Customize report format
- Add analysis categories

## Integration with Claude Code

### Using in Claude Code CLI

```bash
# Install to Claude Code skills
cp -r findskills ~/.claude/skills/

# Now use in any session
/findskills https://example.com
```

### Programmatic Usage

```javascript
import { analyzeWebsite } from './findskills.js';

const report = await analyzeWebsite('https://example.com', 'standard');
console.log(report);
```

## Contributing

To improve findskills:

1. Add new analysis categories
2. Improve detection algorithms
3. Add more examples
4. Document findings
5. Share improvements

## License

MIT - Use freely for research and learning

## Resources

- [Firecrawl Documentation](https://www.firecrawl.dev/)
- [Claude Code Skills Guide](https://claude.ai/docs/skills)
- [Web Design Patterns](https://www.nngroup.com/articles/web-design-patterns/)

## Support

For issues or questions:
- Check the troubleshooting section
- Review the [Firecrawl docs](https://www.firecrawl.dev/)
- Open an issue on GitHub

---

**Happy analyzing! 🎨**
