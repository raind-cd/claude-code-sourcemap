# findskills - Website Frontend Design Analysis

Analyzes a website's frontend design and provides detailed insights for implementation or cloning.

## Description

The `/findskills` skill examines a specified website URL and produces a comprehensive analysis of its frontend architecture, design patterns, component structure, styling approach, and key implementation details. This enables developers to understand and recreate similar designs.

## Trigger

Use this skill when you need to:
- Understand a website's frontend design architecture
- Extract design patterns and component structure  
- Identify styling frameworks and techniques
- Document design decisions for implementation
- Clone or recreate a website's visual/interactive design

Example phrases:
- "Analyze this website's design: https://example.com"
- "What design patterns does this site use?"
- "Help me understand the frontend architecture of..."
- "/findskills https://website.com"

## Implementation

The skill uses Firecrawl to:

1. **Fetch and Parse**: Extract the complete website structure and assets
2. **Analyze Architecture**: Identify component hierarchy and layout patterns
3. **Extract Styling**: Determine CSS frameworks, design systems, and styling approaches
4. **Document Components**: Catalog reusable UI components and patterns
5. **Summarize**: Generate a structured report of findings

### Input

- **URL** (required): The website URL to analyze
- **Depth** (optional): Analysis depth - "quick", "standard", or "deep"
  - quick: Summary of main design patterns
  - standard: Complete component and styling analysis (default)
  - deep: Full extraction with asset inventory

### Output

A structured analysis document containing:

```
# [Website Name] - Frontend Design Analysis

## Overview
- Primary design system/framework
- Key design patterns
- Technology stack

## Color Palette
- Primary colors
- Secondary colors
- Neutral palette

## Typography
- Font families used
- Font sizes and scales
- Line heights and spacing

## Component Catalog
### Navigation
- Menu structure
- Responsive behavior
- Interactive states

### Hero/Featured Sections
- Layout approach
- Media handling
- Typography

### Cards/List Items
- Structure
- Interactive states
- Spacing

### Forms
- Input styling
- Validation patterns
- Button states

### Other Key Components
- [Listed by prominence]

## Layout & Spacing
- Grid system (if any)
- Spacing scales
- Breakpoints

## Interactions & Animations
- Hover states
- Transitions
- Scroll behaviors
- Modals/Overlays

## Technology Stack
- CSS frameworks
- Component libraries
- Build tools
- Performance considerations

## Implementation Recommendations
- Reusable patterns
- Design system opportunities
- Performance optimizations
```

## Usage Example

```bash
/findskills https://vercel.com
```

Claude will:
1. Crawl and analyze the website
2. Extract design patterns and component structure
3. Identify styling approaches
4. Generate a comprehensive design document
5. Provide implementation recommendations

## Technical Details

### Tools Required
- Firecrawl API access
- Web fetch capabilities

### Permissions Needed
- Network access (HTTPS)
- API token (if using Firecrawl hosted version)

### Limitations
- JavaScript-heavy sites may require additional rendering time
- Dynamic content loaded after page load may not be captured
- Protected/authenticated pages cannot be analyzed

## Notes

- The analysis focuses on publicly visible frontend design
- Generated reports are suitable for:
  - Design system documentation
  - Implementation guides
  - Design pattern learning
  - Competitive analysis
  
- Use responsibly and respect website terms of service
- For commercial sites, get permission before detailed analysis
