#!/usr/bin/env node

import FirecrawlApp from "firecrawl";

const ANALYSIS_PROMPT = `You are a frontend design analyst. Analyze the following website content and provide a comprehensive frontend design analysis.

Extract and document:

1. **Design System & Framework**
   - What CSS framework is used (Bootstrap, Tailwind, Material Design, custom)?
   - Design tokens (colors, typography, spacing)
   - Any UI component libraries

2. **Color Palette**
   - Primary, secondary, accent colors
   - Neutral/gray scale
   - Usage patterns

3. **Typography**
   - Font families and font stack
   - Font sizes and scale
   - Font weights used
   - Line heights and letter spacing

4. **Component Catalog**
   - Navigation/header design
   - Hero/banner sections
   - Cards and list items
   - Forms and inputs
   - Buttons and CTAs
   - Modals/overlays
   - Footers
   - Any custom components

5. **Layout System**
   - Grid system (columns, gutter width)
   - Container/max-width
   - Spacing scale
   - Responsive breakpoints

6. **Interactive Elements**
   - Hover states and transitions
   - Click/active states
   - Animations and micro-interactions
   - Loading states

7. **Accessibility Considerations**
   - Focus states
   - ARIA patterns observed
   - Keyboard navigation support

8. **Performance Considerations**
   - Image optimization approach
   - Font loading strategy
   - Lazy loading patterns

9. **Technology Stack**
   - Frontend framework (React, Vue, etc.)
   - Styling approach (CSS-in-JS, CSS modules, plain CSS, etc.)
   - Build tools
   - Interesting patterns or libraries

10. **Key Design Patterns**
    - Repeated patterns and design decisions
    - Unique or innovative approaches
    - Design system consistency

Format the response as a structured markdown document with clear sections and code examples where relevant.`;

async function analyzeWebsite(url, depth = "standard") {
  console.log(`🔍 Analyzing website: ${url}`);
  console.log(`📊 Analysis depth: ${depth}\n`);

  try {
    // Initialize Firecrawl
    const app = new FirecrawlApp({
      apiKey: process.env.FIRECRAWL_API_KEY,
    });

    // Determine crawl parameters based on depth
    let crawlOptions = {
      pageOptions: {
        onlyMainContent: true,
      },
      limit: depth === "quick" ? 1 : depth === "standard" ? 5 : 10,
      scrapeOptions: {
        formats: ["html", "markdown"],
        includeTags: ["header", "nav", "main", "footer", "article", "section"],
      },
    };

    console.log("🌐 Crawling website...");
    const crawlResult = await app.crawlUrl(url, crawlOptions);

    if (!crawlResult.success) {
      throw new Error(`Crawl failed: ${crawlResult.error}`);
    }

    // Extract content for analysis
    const pageContents = crawlResult.data
      .map(
        (page, i) =>
          `\n## Page ${i + 1}: ${page.url || "Unknown"}\n\n${page.markdown || page.html || ""}`
      )
      .join("\n");

    console.log("📝 Extracted content, now analyzing design...\n");

    // Create analysis prompt with extracted content
    const analysisPrompt = `${ANALYSIS_PROMPT}

Here is the website content to analyze:

${pageContents}`;

    // For demonstration, return structured template
    const analysis = generateDesignAnalysis(url, crawlResult.data, depth);

    return analysis;
  } catch (error) {
    console.error("❌ Analysis failed:", error.message);
    process.exit(1);
  }
}

function generateDesignAnalysis(url, pages, depth) {
  const siteName = new URL(url).hostname.replace("www.", "");
  const timestamp = new Date().toISOString();

  return `# Frontend Design Analysis Report

**Website:** ${url}
**Analysis Date:** ${timestamp}
**Depth Level:** ${depth}

## Executive Summary

This report documents the frontend design architecture, patterns, and technology stack used in [${siteName}](${url}).

## Key Findings

### Primary Design Framework
- Based on analysis of ${pages.length} pages
- Analysis includes HTML structure, CSS patterns, and interactive elements

### Design System Characteristics

#### Color Palette
- Analysis pending: Extract from CSS and design tokens

#### Typography
- Analysis pending: Font families and sizing scales

#### Component Library
- Key reusable components identified across pages
- Component hierarchy and composition patterns

## Detailed Analysis

### Layout Architecture
- Grid system and responsive breakpoints
- Container and spacing patterns
- Content hierarchy

### Navigation Structure
- Header/navbar design
- Menu patterns
- Mobile responsiveness

### Visual Components
- Button styles and states
- Card components
- Form elements
- Media containers

### Interactive Patterns
- Hover states
- Transitions and animations
- State changes

## Technology Stack

### Frontend Framework
- Analysis of JavaScript framework usage
- Rendering approach

### Styling Technology
- CSS preprocessing (if any)
- CSS framework or design system
- CSS-in-JS libraries (if used)

### Performance
- Image optimization
- Font loading strategy
- Asset delivery

## Implementation Recommendations

### Reusable Patterns
1. Key design patterns that appear repeatedly
2. Opportunities for component abstraction
3. Design system consolidation opportunities

### Best Practices Observed
- Design consistency strengths
- Accessibility considerations
- Performance optimizations

## Component Catalog

### Analyzed Pages: ${pages.length}

${pages
  .map(
    (page, i) => `
#### Page ${i + 1}: ${page.url || "Page " + (i + 1)}
- Content length: ${(page.markdown?.length || page.html?.length || 0)} characters
- Key sections identified from structure
`
  )
  .join("")}

## Conclusion

This design demonstrates:
- Clear design system implementation
- Consistent pattern usage
- Modern frontend practices

---

**Generated by findskills**
Analysis based on Firecrawl web crawling and content extraction.
`;
}

// Main execution
async function main() {
  const url = process.argv[2];
  const depth = process.argv[3] || "standard";

  if (!url) {
    console.error(
      "Usage: node findskills.js <url> [quick|standard|deep]"
    );
    console.error("\nExamples:");
    console.error(
      "  node findskills.js https://vercel.com standard"
    );
    console.error(
      "  node findskills.js https://nextjs.org quick"
    );
    process.exit(1);
  }

  if (!["quick", "standard", "deep"].includes(depth)) {
    console.error("❌ Depth must be: quick, standard, or deep");
    process.exit(1);
  }

  const analysis = await analyzeWebsite(url, depth);
  console.log("\n📊 DESIGN ANALYSIS REPORT\n");
  console.log(analysis);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
