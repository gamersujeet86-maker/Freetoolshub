import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CATEGORIES, TOOLS } from './data/tools-data.mjs';
import { GUIDES } from './data/guides-data.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const LASTMOD = '2026-12-14';

const ICONS = {
  image: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>`,
  pdf: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
  text: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
  developer: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  calculators: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/><line x1="8" y1="19" x2="16" y2="19"/></svg>`,
  search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
  arrow: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
};

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function writePage(relPath, html) {
  const fullPath = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html.trim() + '\n', 'utf-8');
}

function renderBrandSvg() {
  return `<svg class="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#6C4CF1"/><rect x="14" y="15" width="36" height="9" rx="3" fill="#FFFFFF"/><rect x="14" y="28" width="24" height="9" rx="3" fill="#DDD4FF"/><rect x="14" y="41" width="14" height="9" rx="3" fill="#FFFFFF"/><circle cx="44" cy="45.5" r="5.5" fill="#FFFFFF"/></svg>`;
}

function renderHeader(root, activeNav) {
  const catLinks = CATEGORIES.map((c) => {
    const count = TOOLS.filter((t) => t.categorySlug === c.slug).length;
    return `<a class="dropdown-item" href="${root}tools/${c.slug}/index.html"><span>${esc(c.name)}</span><span class="dropdown-count">${count}</span></a>`;
  }).join('\n          ');

  const mobileCatLinks = CATEGORIES.map(
    (c) => `<li><a href="${root}tools/${c.slug}/index.html">${esc(c.name)}</a></li>`
  ).join('\n        ');

  return `
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="${root}index.html" aria-label="FreeToolsHub Home">
        ${renderBrandSvg()}
        <span>FreeToolsHub</span>
      </a>

      <nav class="primary-nav" aria-label="Primary navigation">
        <a class="nav-link" href="${root}index.html"${activeNav === 'home' ? ' aria-current="page"' : ''}>Home</a>
        <a class="nav-link" href="${root}tools/index.html"${activeNav === 'tools' ? ' aria-current="page"' : ''}>All Tools</a>
        <div class="nav-dropdown">
          <button id="categories-dropdown-btn" type="button" class="nav-dropdown-btn" aria-expanded="false" aria-controls="categories-dropdown-menu">
            <span>Categories</span>
            ${ICONS.chevron}
          </button>
          <div id="categories-dropdown-menu" class="nav-dropdown-menu" role="menu">
            ${catLinks}
          </div>
        </div>
        <a class="nav-link" href="${root}guides/index.html"${activeNav === 'guides' ? ' aria-current="page"' : ''}>Guides</a>
        <a class="nav-link" href="${root}pages/about.html"${activeNav === 'about' ? ' aria-current="page"' : ''}>About</a>
      </nav>

      <div class="header-actions">
        <button id="header-search-btn" type="button" class="icon-btn" aria-label="Search tools">
          ${ICONS.search}
          <span class="search-trigger-label">Search</span>
          <span class="kbd-hint" aria-hidden="true">Ctrl K</span>
        </button>
        <button id="mobile-menu-btn" type="button" class="icon-btn mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
          ${ICONS.menu}
        </button>
      </div>
    </div>
  </header>

  <div id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
    <nav aria-label="Mobile navigation">
      <ul class="mobile-nav-list">
        <li><a href="${root}index.html">Home</a></li>
        <li><a href="${root}tools/index.html">All Tools (25)</a></li>
        <li><a href="${root}guides/index.html">Guides</a></li>
        <li><a href="${root}pages/about.html">About</a></li>
        <li><a href="${root}pages/contact.html">Contact</a></li>
      </ul>
      <div class="mobile-nav-group-title">Tool Categories</div>
      <ul class="mobile-nav-list">
        ${mobileCatLinks}
      </ul>
    </nav>
  </div>

  <div id="search-modal-backdrop" class="search-modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Search FreeToolsHub tools">
    <div class="search-modal">
      <div class="search-modal-head">
        ${ICONS.search}
        <label for="modal-search-input" class="sr-only">Search all tools</label>
        <input id="modal-search-input" class="search-modal-input" type="search" placeholder="Search 25 free tools (e.g., Compress Image, Merge PDF, GST, JSON)..." autocomplete="off">
        <button id="modal-search-clear" type="button" class="search-clear-btn" aria-label="Clear search" hidden>&times;</button>
        <button id="search-modal-close" type="button" class="btn btn-subtle btn-sm">Close</button>
      </div>
      <div id="modal-search-results" class="search-modal-body" role="listbox" aria-label="Search results"></div>
    </div>
  </div>`;
}

function renderFooter(root) {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand-link" href="${root}index.html" style="margin-bottom:12px;">
            ${renderBrandSvg()}
            <span>FreeToolsHub</span>
          </a>
          <p style="font-size:0.9rem;max-width:34ch;margin-bottom:0;">
            Everything You Need. All in One Place. Free browser-based utilities built for speed, accuracy, and privacy.
          </p>
        </div>

        <div>
          <div class="footer-col-title">Categories</div>
          <ul class="footer-links">
            ${CATEGORIES.map((c) => `<li><a href="${root}tools/${c.slug}/index.html">${esc(c.name)}</a></li>`).join('\n            ')}
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Popular Tools</div>
          <ul class="footer-links">
            <li><a href="${root}tools/image-compressor.html">Image Compressor</a></li>
            <li><a href="${root}tools/pdf-merger.html">PDF Merger</a></li>
            <li><a href="${root}tools/word-counter.html">Word Counter</a></li>
            <li><a href="${root}tools/json-formatter.html">JSON Formatter</a></li>
            <li><a href="${root}tools/gst-calculator.html">GST Calculator</a></li>
            <li><a href="${root}tools/emi-calculator.html">EMI Calculator</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Platform</div>
          <ul class="footer-links">
            <li><a href="${root}pages/about.html">About</a></li>
            <li><a href="${root}pages/contact.html">Contact</a></li>
            <li><a href="${root}pages/privacy-policy.html">Privacy Policy</a></li>
            <li><a href="${root}pages/terms.html">Terms</a></li>
            <li><a href="${root}pages/disclaimer.html">Disclaimer</a></li>
            <li><a href="${root}pages/sitemap.html">Sitemap</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 FreeToolsHub. All rights reserved.</span>
        <span>All file tools process directly in your browser.</span>
      </div>
    </div>
  </footer>`;
}

function renderDocument({
  root,
  title,
  description,
  canonicalRel,
  activeNav,
  bodyAttr = '',
  jsonLd = [],
  includePdfLib = false,
  includeToolsScript = false,
  mainHtml,
}) {
  const ldBlocks = jsonLd
    .map((obj) => `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n</script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonicalRel)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="FreeToolsHub">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalRel)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="theme-color" content="#6C4CF1">
  <!-- Optional Google Search Console verification tag (uncomment and paste your verified token): -->
  <!-- <meta name="google-site-verification" content="YOUR_VERIFICATION_TOKEN"> -->
  <link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="${root}manifest.json">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${root}assets/css/style.css">
  <link rel="stylesheet" href="${root}assets/css/responsive.css">
  ${ldBlocks}
</head>
<body data-root="${root}"${bodyAttr ? ' ' + bodyAttr : ''}>
  ${renderHeader(root, activeNav)}
  <main id="main-content">
    ${mainHtml}
  </main>
  ${renderFooter(root)}
  <script defer src="${root}assets/js/utilities.js"></script>
  <script defer src="${root}assets/js/seo.js"></script>
  <script defer src="${root}assets/js/search.js"></script>
  <script defer src="${root}assets/js/app.js"></script>
  ${includePdfLib ? `<script defer src="${root}assets/lib/pdf-lib.min.js"></script>` : ''}
  ${includeToolsScript ? `<script defer src="${root}assets/js/tools.js"></script>` : ''}
</body>
</html>`;
}

function renderToolCard(tool, root, includeCategoryAttr = false) {
  return `
    <article class="tool-card"${includeCategoryAttr ? ` data-tool-category="${tool.categorySlug}"` : ''}>
      <div class="tool-card-top">
        <div class="tool-icon-box">${ICONS[tool.categorySlug]}</div>
        <span class="tool-meta-line">${esc(tool.category)}</span>
        <h3 class="tool-card-title">${esc(tool.name)}</h3>
        <p class="tool-card-desc">${esc(tool.shortDesc)}</p>
      </div>
      <a class="tool-card-link" href="${root}tools/${tool.slug}.html">Open Tool ${ICONS.arrow}</a>
    </article>`;
}

function renderHeroGraphic() {
  return `
  <div class="hero-visual" aria-label="Overview of FreeToolsHub browser utilities">
    <svg viewBox="0 0 460 320" width="460" height="320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Workspace preview showing Image Compressor, PDF Merger, JSON Formatter, and EMI Calculator modules">
      <rect width="460" height="320" rx="10" fill="#F8F7FC"/>
      <!-- Top Window Frame -->
      <rect x="16" y="16" width="428" height="36" rx="8" fill="#FFFFFF" stroke="#EAE7F2"/>
      <circle cx="34" cy="34" r="4.5" fill="#D4CEE6"/>
      <circle cx="49" cy="34" r="4.5" fill="#D4CEE6"/>
      <circle cx="64" cy="34" r="4.5" fill="#D4CEE6"/>
      <rect x="88" y="27" width="160" height="14" rx="4" fill="#F3F0FF"/>
      <rect x="372" y="25" width="56" height="18" rx="4" fill="#6C4CF1"/>

      <!-- Module 1: Image Compressor -->
      <rect x="16" y="66" width="206" height="114" rx="10" fill="#FFFFFF" stroke="#EAE7F2"/>
      <rect x="32" y="82" width="30" height="30" rx="6" fill="#F3F0FF"/>
      <rect x="39" y="89" width="16" height="16" rx="3" stroke="#6C4CF1" stroke-width="2"/>
      <text x="74" y="95" fill="#191827" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Image Compressor</text>
      <text x="74" y="111" fill="#5D5A70" font-family="DM Sans, sans-serif" font-size="11">Local Canvas · WebP / JPG</text>
      <rect x="32" y="128" width="174" height="8" rx="4" fill="#EAE7F2"/>
      <rect x="32" y="128" width="128" height="8" rx="4" fill="#6C4CF1"/>
      <text x="32" y="158" fill="#5D5A70" font-family="JetBrains Mono, monospace" font-size="11">2.4 MB  →  540 KB</text>

      <!-- Module 2: PDF Merger -->
      <rect x="238" y="66" width="206" height="114" rx="10" fill="#FFFFFF" stroke="#EAE7F2"/>
      <rect x="254" y="82" width="30" height="30" rx="6" fill="#F3F0FF"/>
      <path d="M264 89h8l5 5v11h-13V89z" stroke="#6C4CF1" stroke-width="2" fill="none"/>
      <text x="296" y="95" fill="#191827" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">PDF Toolkit</text>
      <text x="296" y="111" fill="#5D5A70" font-family="DM Sans, sans-serif" font-size="11">Merge · Split · Rotate</text>
      <rect x="254" y="126" width="174" height="16" rx="4" fill="#F8F7FC" stroke="#EAE7F2"/>
      <rect x="254" y="148" width="174" height="16" rx="4" fill="#F8F7FC" stroke="#EAE7F2"/>
      <text x="262" y="138" fill="#191827" font-family="JetBrains Mono, monospace" font-size="10">01. cover-letter.pdf</text>
      <text x="262" y="160" fill="#191827" font-family="JetBrains Mono, monospace" font-size="10">02. resume-2026.pdf</text>

      <!-- Module 3: JSON Formatter -->
      <rect x="16" y="194" width="206" height="110" rx="10" fill="#FFFFFF" stroke="#EAE7F2"/>
      <text x="32" y="218" fill="#191827" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">JSON &amp; Dev Utilities</text>
      <rect x="32" y="230" width="174" height="58" rx="6" fill="#F8F7FC" stroke="#EAE7F2"/>
      <text x="42" y="248" fill="#6C4CF1" font-family="JetBrains Mono, monospace" font-size="10">{ "status": "valid",</text>
      <text x="42" y="264" fill="#191827" font-family="JetBrains Mono, monospace" font-size="10">  "local": true,</text>
      <text x="42" y="280" fill="#5D5A70" font-family="JetBrains Mono, monospace" font-size="10">  "tools": 25 }</text>

      <!-- Module 4: Financial Calculators -->
      <rect x="238" y="194" width="206" height="110" rx="10" fill="#FFFFFF" stroke="#EAE7F2"/>
      <text x="254" y="218" fill="#191827" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">GST &amp; EMI Calculators</text>
      <text x="254" y="236" fill="#5D5A70" font-family="DM Sans, sans-serif" font-size="11">Exact formulas · Zero sign-up</text>
      <rect x="254" y="248" width="82" height="40" rx="6" fill="#F3F0FF"/>
      <text x="264" y="264" fill="#5D5A70" font-family="DM Sans, sans-serif" font-size="10">CGST + SGST</text>
      <text x="264" y="280" fill="#6C4CF1" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">9% + 9%</text>
      <rect x="346" y="248" width="82" height="40" rx="6" fill="#F8F7FC" stroke="#EAE7F2"/>
      <text x="356" y="264" fill="#5D5A70" font-family="DM Sans, sans-serif" font-size="10">Monthly EMI</text>
      <text x="356" y="280" fill="#191827" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">8,678.23</text>
    </svg>
  </div>`;
}

/* ==================== 1. HOMEPAGE ==================== */
function buildHomepage() {
  const popularTools = TOOLS.filter((t) => t.popular).slice(0, 8);
  const homeFaqs = [
    {
      q: 'Are all tools on FreeToolsHub completely free to use?',
      a: 'Yes. Every one of our 25 image, PDF, text, developer, and calculator utilities is free to use directly in your browser with no account registration or usage paywalls.',
    },
    {
      q: 'What happens to images and PDFs I upload to FreeToolsHub?',
      a: 'Your files stay on your device. Image tools use the browser’s native HTML5 Canvas API and PDF tools use the bundled open-source pdf-lib library running locally inside your browser tab.',
    },
    {
      q: 'Do the calculators work offline or on mobile phones?',
      a: 'Every calculator and text utility runs purely in client-side vanilla JavaScript with a mobile-first responsive layout tested down to 320px screens.',
    },
    {
      q: 'Which third-party libraries does FreeToolsHub use?',
      a: 'Only pdf-lib (MIT License) is loaded on the five PDF tool pages to read, combine, split, rotate, and export PDF documents locally. All other 20 tools use zero external JavaScript libraries.',
    },
  ];

  const mainHtml = `
    <!-- B. Hero Section -->
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <h1>Free Online Tools for Everyday Tasks</h1>
          <p class="hero-lead">Compress images, convert files, calculate percentages, format code and complete everyday tasks with simple, free online utilities.</p>

          <div class="hero-search-wrap">
            <form id="hero-search-form" class="hero-search-form" role="search" aria-label="Search FreeToolsHub tools">
              ${ICONS.search}
              <label for="hero-search-input" class="sr-only">Search tools by name, category, or keyword</label>
              <input id="hero-search-input" class="hero-search-input" type="search" placeholder="Search 25 free tools (Image, PDF, GST, JSON)..." autocomplete="off">
              <button id="hero-search-clear" type="button" class="search-clear-btn" aria-label="Clear search" hidden>&times;</button>
              <button type="submit" class="btn btn-primary">Search</button>
            </form>
            <div id="hero-search-results" class="search-results-popover" role="listbox" aria-label="Matching tools" hidden></div>
          </div>

          <div class="hero-meta-links" aria-label="Popular searches">
            <span>Popular:</span>
            <a href="./tools/image-compressor.html">Image Compressor</a>
            <span class="meta-sep" aria-hidden="true">·</span>
            <a href="./tools/pdf-merger.html">PDF Merger</a>
            <span class="meta-sep" aria-hidden="true">·</span>
            <a href="./tools/gst-calculator.html">GST Calculator</a>
            <span class="meta-sep" aria-hidden="true">·</span>
            <a href="./tools/json-formatter.html">JSON Formatter</a>
            <span class="meta-sep" aria-hidden="true">·</span>
            <a href="./tools/emi-calculator.html">EMI Calculator</a>
          </div>
          <div id="recent-tools-bar" class="hero-meta-links" hidden aria-label="Recently used tools"></div>
        </div>

        ${renderHeroGraphic()}
      </div>
    </section>

    <!-- AdSense Readiness Slot (hidden until approved publisher ID is configured) -->
    <div class="container">
      <div class="ad-slot" data-ad-slot="below-hero" aria-hidden="true" hidden></div>
    </div>

    <!-- C. Popular Tools -->
    <section class="section" aria-labelledby="popular-tools-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="popular-tools-heading">Popular Tools</h2>
            <p class="section-subtitle">Eight everyday utilities used most frequently across images, PDFs, writing, code, and finance.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./tools/index.html">Browse All 25 Tools</a>
        </div>
        <div class="tools-grid">
          ${popularTools.map((t) => renderToolCard(t, './', false)).join('\n')}
        </div>
      </div>
    </section>

    <!-- D. Tool Categories -->
    <section class="section section-surface" aria-labelledby="categories-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="categories-heading">Tool Categories</h2>
            <p class="section-subtitle">Explore focused collections organized by task—five dedicated utilities in each category.</p>
          </div>
        </div>
        <div class="categories-grid">
          ${CATEGORIES.map((c) => {
            const count = TOOLS.filter((t) => t.categorySlug === c.slug).length;
            return `
            <a class="category-card" href="./tools/${c.slug}/index.html">
              <div class="tool-icon-box">${ICONS[c.slug]}</div>
              <h3 style="margin-bottom:4px;">${esc(c.name)}</h3>
              <p class="tool-card-desc">${esc(c.shortDesc)}</p>
              <span class="category-card-count">${count} free tools</span>
            </a>`;
          }).join('\n')}
        </div>
      </div>
    </section>

    <div class="container">
      <div class="ad-slot" data-ad-slot="mid-homepage" aria-hidden="true" hidden></div>
    </div>

    <!-- E. All Tools -->
    <section id="all-tools" class="section" aria-labelledby="all-tools-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="all-tools-heading">All 25 Online Tools</h2>
            <p id="visible-tools-count" class="section-subtitle">Showing 25 tools across 5 categories.</p>
          </div>
          <div class="filter-tabs" role="group" aria-label="Filter tools by category">
            <button type="button" class="filter-tab active" data-filter-category="all" aria-pressed="true">All (25)</button>
            ${CATEGORIES.map((c) => `<button type="button" class="filter-tab" data-filter-category="${c.slug}" aria-pressed="false">${esc(c.name.replace(' Tools', ''))}</button>`).join('\n            ')}
          </div>
        </div>
        <div class="tools-grid">
          ${TOOLS.map((t) => renderToolCard(t, './', true)).join('\n')}
        </div>
      </div>
    </section>

    <!-- F. Why FreeToolsHub -->
    <section class="section section-surface" aria-labelledby="why-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="why-heading">Why FreeToolsHub</h2>
            <p class="section-subtitle">Everything You Need. All in One Place—engineered for clarity, privacy, and everyday reliability.</p>
          </div>
        </div>
        <div class="benefit-grid">
          <div class="benefit-item">
            <span class="benefit-index">01</span>
            <h3>Free to Use</h3>
            <p class="tool-card-desc">Every tool works out of the box without subscriptions, watermarks, or daily file quotas.</p>
          </div>
          <div class="benefit-item">
            <span class="benefit-index">02</span>
            <h3>No Registration</h3>
            <p class="tool-card-desc">Open a tool, complete your task, and close the tab—no email sign-ups or account walls.</p>
          </div>
          <div class="benefit-item">
            <span class="benefit-index">03</span>
            <h3>Privacy-Friendly</h3>
            <p class="tool-card-desc">Images, PDFs, text, and JSON are processed locally inside your browser rather than uploaded to remote servers.</p>
          </div>
          <div class="benefit-item">
            <span class="benefit-index">04</span>
            <h3>Mobile-Friendly</h3>
            <p class="tool-card-desc">Responsive layouts and comfortable touch targets work smoothly from 320px smartphones to wide desktops.</p>
          </div>
          <div class="benefit-item">
            <span class="benefit-index">05</span>
            <h3>Fast Performance</h3>
            <p class="tool-card-desc">Built with clean HTML5, CSS3, and lightweight vanilla JavaScript without heavy framework bundles.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- G. How It Works -->
    <section class="section" aria-labelledby="how-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="how-heading">How It Works</h2>
            <p class="section-subtitle">Three straightforward steps from input to result—without waiting on server upload queues.</p>
          </div>
        </div>
        <div class="steps-grid">
          <div class="step-card">
            <span class="step-num">01.</span>
            <h3>Select a Tool</h3>
            <p class="tool-card-desc">Search by keyword or pick from Image, PDF, Text, Developer, and Calculator categories.</p>
          </div>
          <div class="step-card">
            <span class="step-num">02.</span>
            <h3>Enter or Upload Data</h3>
            <p class="tool-card-desc">Drop a file from your device or enter numbers and text. Inputs are validated immediately in your browser.</p>
          </div>
          <div class="step-card">
            <span class="step-num">03.</span>
            <h3>Copy or Download</h3>
            <p class="tool-card-desc">Inspect previews, statistics, or breakdowns and download your output file or copy results in one click.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- H. Useful Guides -->
    <section class="section section-surface" aria-labelledby="guides-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="guides-heading">Useful Guides &amp; Tutorials</h2>
            <p class="section-subtitle">Practical step-by-step explanations and worked examples to get accurate results faster.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="./guides/index.html">View All Guides</a>
        </div>
        <div class="guides-grid">
          ${GUIDES.map((g) => `
            <a class="guide-card" href="./guides/${g.slug}.html">
              <div>
                <div class="tool-meta-line">${esc(g.category)} · ${esc(g.readTime)}</div>
                <h3 style="margin-top:8px;">${esc(g.title)}</h3>
                <p class="tool-card-desc">${esc(g.summary)}</p>
              </div>
              <span class="tool-card-link">Read Guide ${ICONS.arrow}</span>
            </a>`).join('\n')}
        </div>
      </div>
    </section>

    <!-- I. FAQ Section -->
    <section class="section" aria-labelledby="faq-heading">
      <div class="container container-narrow">
        <h2 id="faq-heading">Frequently Asked Questions</h2>
        <p class="section-subtitle" style="margin-bottom:24px;">Clear answers about privacy, local browser processing, and supported tools.</p>
        <div class="faq-list">
          ${homeFaqs
            .map(
              (f) => `
            <details class="faq-item">
              <summary>${esc(f.q)}</summary>
              <div class="faq-answer">${esc(f.a)}</div>
            </details>`
            )
            .join('\n')}
        </div>
      </div>
    </section>
  `;

  const html = renderDocument({
    root: './',
    title: 'FreeToolsHub — Free Online Tools for Everyday Tasks',
    description:
      'Compress images, merge PDFs, count words, format JSON, and calculate percentages, GST, and EMI with 25 free, privacy-friendly browser utilities.',
    canonicalRel: './index.html',
    activeNav: 'home',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'FreeToolsHub',
        description: 'Free browser-based online utilities platform for images, PDFs, text, developers, and calculators.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'FreeToolsHub',
        description: 'Everything You Need. All in One Place. 25 free client-side online tools.',
      },
    ],
    mainHtml,
  });

  writePage('index.html', html);
}

/* ==================== 2. ALL TOOLS & CATEGORY PAGES ==================== */
function buildToolsDirectoryAndCategories() {
  // /tools/index.html
  const allToolsMain = `
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="../index.html">Home</a></li>
          <li aria-current="page">All Tools</li>
        </ol>
      </nav>
      <div class="tool-page-header">
        <h1>All 25 Free Online Tools</h1>
        <p class="section-subtitle">Browse every utility available on FreeToolsHub or filter by category. All file processing stays locally in your browser.</p>
      </div>
      <div class="section-header" style="margin-bottom:24px;">
        <p id="visible-tools-count" class="section-subtitle">Showing 25 tools</p>
        <div class="filter-tabs" role="group" aria-label="Filter tools by category">
          <button type="button" class="filter-tab active" data-filter-category="all" aria-pressed="true">All (25)</button>
          ${CATEGORIES.map((c) => `<button type="button" class="filter-tab" data-filter-category="${c.slug}" aria-pressed="false">${esc(c.name.replace(' Tools', ''))}</button>`).join('\n          ')}
        </div>
      </div>
      <div class="tools-grid" style="margin-bottom:56px;">
        ${TOOLS.map((t) => renderToolCard(t, '../', true)).join('\n')}
      </div>
    </div>`;

  writePage(
    'tools/index.html',
    renderDocument({
      root: '../',
      title: 'All 25 Free Online Tools — Complete Directory | FreeToolsHub',
      description:
        'Explore all 25 free client-side tools on FreeToolsHub across Image Tools, PDF Tools, Text Tools, Developer Tools, and Calculators.',
      canonicalRel: '../tools/index.html',
      activeNav: 'tools',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '../index.html' },
            { '@type': 'ListItem', position: 2, name: 'All Tools' },
          ],
        },
      ],
      mainHtml: allToolsMain,
    })
  );

  // /tools/<category>/index.html
  for (const cat of CATEGORIES) {
    const catTools = TOOLS.filter((t) => t.categorySlug === cat.slug);
    const catMain = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../../index.html">Home</a></li>
            <li><a href="../index.html">All Tools</a></li>
            <li aria-current="page">${esc(cat.name)}</li>
          </ol>
        </nav>
        <div class="tool-page-header">
          <h1>${esc(cat.name)}</h1>
          <p class="section-subtitle">${esc(cat.shortDesc)}</p>
        </div>
        <div class="tools-grid-3" style="margin-bottom:56px;">
          ${catTools.map((t) => renderToolCard(t, '../../', false)).join('\n')}
        </div>
      </div>`;

    writePage(
      `tools/${cat.slug}/index.html`,
      renderDocument({
        root: '../../',
        title: cat.seoTitle,
        description: cat.seoDesc,
        canonicalRel: `../../tools/${cat.slug}/index.html`,
        activeNav: 'tools',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '../../index.html' },
              { '@type': 'ListItem', position: 2, name: 'All Tools', item: '../index.html' },
              { '@type': 'ListItem', position: 3, name: cat.name },
            ],
          },
        ],
        mainHtml: catMain,
      })
    );
  }
}

/* ==================== 3. ALL 25 INDIVIDUAL TOOL PAGES ==================== */
function buildToolPages() {
  for (const tool of TOOLS) {
    const relatedTools = tool.related
      .map((slug) => TOOLS.find((t) => t.slug === slug))
      .filter(Boolean);
    const guide = GUIDES.find((g) => g.slug === tool.guideSlug);

    const mainHtml = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li><a href="./${tool.categorySlug}/index.html">${esc(tool.category)}</a></li>
            <li aria-current="page">${esc(tool.name)}</li>
          </ol>
        </nav>

        <header class="tool-page-header">
          <div class="tool-meta-line" style="margin-bottom:6px;">${esc(tool.category)} · Browser-local processing</div>
          <h1>${esc(tool.name)}</h1>
          <p class="section-subtitle">${esc(tool.intro)}</p>
        </header>

        <section class="tool-workspace" aria-label="${esc(tool.name)} interactive workspace">
          ${tool.workspaceHtml}
        </section>

        <div class="content-sections">
          <article class="prose">
            <h2>How to Use ${esc(tool.name)}</h2>
            <ol>
              ${tool.instructions.map((step) => `<li>${esc(step)}</li>`).join('\n              ')}
            </ol>

            <h2>Example Usage</h2>
            <p>${esc(tool.example)}</p>

            <h2>Frequently Asked Questions</h2>
            <div class="faq-list">
              ${tool.faqs
                .map(
                  (f) => `
                <details class="faq-item">
                  <summary>${esc(f.q)}</summary>
                  <div class="faq-answer">${esc(f.a)}</div>
                </details>`
                )
                .join('\n')}
            </div>

            <div class="ad-slot" data-ad-slot="tool-bottom" aria-hidden="true" hidden></div>
          </article>

          <aside aria-label="Related tools and guides">
            <div class="sidebar-box">
              <h3>Related Tools</h3>
              <ul class="sidebar-links">
                ${relatedTools.map((rt) => `<li><a href="./${rt.slug}.html">${esc(rt.name)}</a></li>`).join('\n                ')}
              </ul>
            </div>

            ${
              guide
                ? `
            <div class="sidebar-box">
              <h3>Helpful Guide</h3>
              <p class="tool-card-desc" style="margin-bottom:10px;">${esc(guide.summary)}</p>
              <a class="tool-card-link" href="../guides/${guide.slug}.html">${esc(guide.title)} ${ICONS.arrow}</a>
            </div>`
                : ''
            }

            <div class="sidebar-box">
              <h3>Privacy Note</h3>
              <p class="tool-card-desc" style="margin-bottom:0;">
                ${
                  tool.needsPdfLib
                    ? 'PDF processing runs locally in your browser using pdf-lib (MIT License). Your documents are never uploaded to external servers.'
                    : 'All calculations and file transformations run locally in your browser tab without transmitting your inputs to a backend server.'
                }
              </p>
            </div>
          </aside>
        </div>
      </div>`;

    writePage(
      `tools/${tool.slug}.html`,
      renderDocument({
        root: '../',
        title: tool.seoTitle,
        description: tool.seoDesc,
        canonicalRel: `../tools/${tool.slug}.html`,
        activeNav: 'tools',
        bodyAttr: `data-tool-slug="${tool.slug}"`,
        includePdfLib: tool.needsPdfLib,
        includeToolsScript: true,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '../index.html' },
              { '@type': 'ListItem', position: 2, name: tool.category, item: `./${tool.categorySlug}/index.html` },
              { '@type': 'ListItem', position: 3, name: tool.name },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: tool.name,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any (Web Browser)',
            description: tool.seoDesc,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        ],
        mainHtml,
      })
    );
  }
}

/* ==================== 4. GUIDES INDEX & ALL 8 EDITORIAL ARTICLES ==================== */
function buildGuidePages() {
  const indexMain = `
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="../index.html">Home</a></li>
          <li aria-current="page">Guides</li>
        </ol>
      </nav>
      <div class="tool-page-header">
        <h1>Useful Guides &amp; Practical Tutorials</h1>
        <p class="section-subtitle">Clear explanations, exact formulas, and step-by-step walkthroughs to help you get better results with images, PDFs, text, JSON, GST, and loans.</p>
      </div>
      <div class="guides-grid" style="margin-bottom:56px;">
        ${GUIDES.map((g) => `
          <a class="guide-card" href="./${g.slug}.html">
            <div>
              <div class="tool-meta-line">${esc(g.category)} · ${esc(g.readTime)}</div>
              <h2 style="font-size:1.125rem;margin-top:8px;">${esc(g.title)}</h2>
              <p class="tool-card-desc">${esc(g.summary)}</p>
            </div>
            <span class="tool-card-link">Read Guide ${ICONS.arrow}</span>
          </a>`).join('\n')}
      </div>
    </div>`;

  writePage(
    'guides/index.html',
    renderDocument({
      root: '../',
      title: 'Guides & Tutorials — Image, PDF, GST, JSON & EMI | FreeToolsHub',
      description:
        'Read practical guides on image compression, PNG to JPG conversion, percentage formulas, Indian GST calculation, JSON formatting, PDF merging, and loan EMI.',
      canonicalRel: '../guides/index.html',
      activeNav: 'guides',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '../index.html' },
            { '@type': 'ListItem', position: 2, name: 'Guides' },
          ],
        },
      ],
      mainHtml: indexMain,
    })
  );

  for (const guide of GUIDES) {
    const linkedTools = guide.relatedTools
      .map((slug) => TOOLS.find((t) => t.slug === slug))
      .filter(Boolean);
    const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);

    const articleMain = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li><a href="./index.html">Guides</a></li>
            <li aria-current="page">${esc(guide.title)}</li>
          </ol>
        </nav>

        <header class="tool-page-header" style="max-width:780px;">
          <div class="tool-meta-line" style="margin-bottom:8px;">${esc(guide.category)} · ${esc(guide.readTime)} · Updated ${LASTMOD}</div>
          <h1>${esc(guide.title)}</h1>
          <p class="section-subtitle">${esc(guide.summary)}</p>
        </header>

        <div class="content-sections">
          <article class="prose">
            ${guide.bodyHtml}
          </article>

          <aside aria-label="Tools referenced in this guide">
            <div class="sidebar-box">
              <h3>Tools Mentioned</h3>
              <ul class="sidebar-links">
                ${linkedTools.map((t) => `<li><a href="../tools/${t.slug}.html">${esc(t.name)}</a></li>`).join('\n                ')}
              </ul>
            </div>
            <div class="sidebar-box">
              <h3>More Guides</h3>
              <ul class="sidebar-links">
                ${otherGuides.map((og) => `<li><a href="./${og.slug}.html">${esc(og.title)}</a></li>`).join('\n                ')}
              </ul>
            </div>
          </aside>
        </div>
      </div>`;

    writePage(
      `guides/${guide.slug}.html`,
      renderDocument({
        root: '../',
        title: guide.seoTitle,
        description: guide.seoDesc,
        canonicalRel: `../guides/${guide.slug}.html`,
        activeNav: 'guides',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '../index.html' },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: './index.html' },
              { '@type': 'ListItem', position: 3, name: guide.title },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title,
            description: guide.seoDesc,
            datePublished: LASTMOD,
            dateModified: LASTMOD,
            author: { '@type': 'Organization', name: 'FreeToolsHub Editorial Team' },
            publisher: { '@type': 'Organization', name: 'FreeToolsHub' },
          },
        ],
        mainHtml: articleMain,
      })
    );
  }
}

/* ==================== 5. STATIC INFO PAGES, HTML SITEMAP & 404 ==================== */
function buildStaticPages() {
  const staticPages = [
    {
      file: 'pages/about.html',
      activeNav: 'about',
      title: 'About FreeToolsHub — Privacy-First Online Utilities',
      desc: 'Learn how FreeToolsHub delivers 25 fast, browser-based tools for images, PDFs, text, developers, and calculators without registration or server uploads.',
      crumb: 'About',
      h1: 'About FreeToolsHub',
      body: `
        <p><strong>FreeToolsHub</strong> was created around a simple principle: everyday utility tasks—compressing a photo, merging two PDFs, counting words, validating JSON, or calculating GST—should be fast, accurate, and private without requiring software installs or account sign-ups.</p>

        <h2>Built for Local Privacy and Speed</h2>
        <p>Instead of routing your personal files through unknown remote servers, FreeToolsHub runs directly inside your web browser using standard HTML5 APIs (Canvas, File API, Web Crypto/TextEncoder) and pure vanilla JavaScript. Even when you merge, split, or rotate PDFs, processing happens strictly on your own device via the bundled open-source <code>pdf-lib</code> library.</p>

        <h2>Open-Source Attribution</h2>
        <ul>
          <li><strong>pdf-lib</strong> (MIT License) — Bundled locally in <code>assets/lib/pdf-lib.min.js</code> for client-side PDF merging, splitting, optimization, rotation, and page extraction. License copy available in <code>assets/lib/PDF-LIB-LICENSE.md</code>.</li>
          <li><strong>Google Fonts</strong> — Plus Jakarta Sans, DM Sans, and JetBrains Mono loaded with <code>display=swap</code> and system font fallbacks.</li>
        </ul>

        <h2>Explore Our 5 Tool Categories</h2>
        <ul>
          ${CATEGORIES.map((c) => `<li><a href="../tools/${c.slug}/index.html">${esc(c.name)}</a> — ${esc(c.shortDesc)}</li>`).join('\n          ')}
        </ul>
      `,
    },
    {
      file: 'pages/contact.html',
      activeNav: '',
      title: 'Contact FreeToolsHub — Report a Bug or Suggest a Tool',
      desc: 'Reach out to FreeToolsHub to report an issue with a tool, suggest a new online utility, or ask a question about browser-local processing.',
      crumb: 'Contact',
      h1: 'Contact FreeToolsHub',
      body: `
        <p>Found a bug in one of our calculators, noticed a browser compatibility quirk, or want to suggest a new utility? Fill out the validated form below to prepare a structured message.</p>
        <div class="tool-workspace" style="margin-top:24px;">
          <div id="contact-status" class="alert" role="alert" hidden></div>
          <form id="contact-form" novalidate>
            <div class="tool-form-grid">
              <div class="field">
                <label for="contact-name">Your Name</label>
                <input id="contact-name" class="input" type="text" required autocomplete="name" placeholder="Alex Sharma">
              </div>
              <div class="field">
                <label for="contact-email">Email Address</label>
                <input id="contact-email" class="input" type="email" required autocomplete="email" placeholder="alex@example.com">
              </div>
            </div>
            <div class="field">
              <label for="contact-topic">Topic</label>
              <select id="contact-topic" class="select">
                <option value="Tool Suggestion">Suggest a New Tool</option>
                <option value="Bug Report">Report a Bug</option>
                <option value="Accessibility Feedback">Accessibility Feedback</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>
            <div class="field">
              <label for="contact-message">Message</label>
              <textarea id="contact-message" class="textarea" rows="5" required placeholder="Describe your question, the tool page, or the issue you noticed..."></textarea>
            </div>
            <div class="toolbar">
              <button type="submit" class="btn btn-primary">Validate &amp; Prepare Email</button>
              <a id="contact-draft-link" class="btn btn-secondary" href="#" hidden>Open Prepared Email Draft</a>
            </div>
          </form>
        </div>
      `,
    },
    {
      file: 'pages/privacy-policy.html',
      activeNav: '',
      title: 'Privacy Policy | FreeToolsHub',
      desc: 'Read how FreeToolsHub handles files, local browser storage, third-party libraries, and optional analytics with a privacy-first design.',
      crumb: 'Privacy Policy',
      h1: 'Privacy Policy',
      body: `
        <p class="tool-meta-line">Effective date: ${LASTMOD}</p>
        <p>FreeToolsHub is designed as a client-side static website so that your documents, images, text inputs, and calculations stay on your own device.</p>

        <h2>1. Local File &amp; Input Processing</h2>
        <p>When you use our Image Tools, PDF Tools, Text Tools, Developer Tools, or Calculators, your files and typed inputs are processed entirely inside your web browser’s memory. We do not upload your files to a server, and we do not operate a backend database that stores uploaded documents or tool inputs.</p>

        <h2>2. Browser Storage</h2>
        <p>FreeToolsHub uses your browser’s <code>localStorage</code> solely to remember up to five recently opened tools on your device for convenient navigation. You can clear this list anytime through your browser’s site data settings.</p>

        <h2>3. External Resources &amp; Libraries</h2>
        <ul>
          <li><strong>pdf-lib (MIT License):</strong> Served directly from this website’s own <code>assets/lib/</code> folder—no external requests are made when processing PDFs.</li>
          <li><strong>Google Fonts:</strong> Font stylesheets may be requested from <code>fonts.googleapis.com</code> and <code>fonts.gstatic.com</code> to render display and monospace typography.</li>
          <li><strong>Optional Analytics &amp; Advertising:</strong> Google Analytics 4 and Google AdSense hooks are disabled by default. If a site operator later enables analytics or advertising, appropriate consent and cookie notices will apply before loading third-party scripts.</li>
        </ul>

        <h2>4. Policy Updates</h2>
        <p>If FreeToolsHub adds features that involve remote processing or optional analytics in the future, this Privacy Policy will be updated transparently before those changes go live.</p>
      `,
    },
    {
      file: 'pages/terms.html',
      activeNav: '',
      title: 'Terms of Use | FreeToolsHub',
      desc: 'Terms governing use of FreeToolsHub free browser utilities, acceptable use, intellectual property, and warranty disclaimers.',
      crumb: 'Terms of Use',
      h1: 'Terms of Use',
      body: `
        <p class="tool-meta-line">Effective date: ${LASTMOD}</p>
        <p>By accessing and using FreeToolsHub, you agree to the following straightforward terms:</p>

        <h2>1. Free Use of Utilities</h2>
        <p>All tools and editorial guides on FreeToolsHub are provided free of charge for personal, educational, and commercial use. You retain full ownership and responsibility for any files or text you process with these tools.</p>

        <h2>2. Accuracy &amp; Verification</h2>
        <p>We implement standard mathematical formulas and carefully test each utility, yet FreeToolsHub is provided on an "as-is" and "as-available" basis without warranties of any kind. Always verify financial, tax (GST), loan (EMI), or critical document outputs independently before filing official submissions or signing agreements.</p>

        <h2>3. Acceptable Use</h2>
        <p>You agree not to attempt to disrupt website hosting, scrape content in violation of hosting provider terms, or misrepresent FreeToolsHub as affiliated with any government agency or financial institution.</p>

        <h2>4. Changes</h2>
        <p>We may update, add, or refine tools and these terms over time to improve accuracy and reliability.</p>
      `,
    },
    {
      file: 'pages/disclaimer.html',
      activeNav: '',
      title: 'Disclaimer | FreeToolsHub',
      desc: 'Important disclaimer regarding calculator estimates, GST and EMI outputs, PDF optimization limits, and informational guides on FreeToolsHub.',
      crumb: 'Disclaimer',
      h1: 'Disclaimer',
      body: `
        <p>The tools and articles published on FreeToolsHub are provided for general utility and educational purposes only.</p>

        <h2>Financial &amp; Tax Calculations</h2>
        <p>Outputs from the <a href="../tools/gst-calculator.html">GST Calculator</a>, <a href="../tools/emi-calculator.html">EMI Calculator</a>, <a href="../tools/percentage-calculator.html">Percentage Calculator</a>, and <a href="../tools/discount-calculator.html">Discount Calculator</a> are mathematical calculations based solely on the numbers you supply. They do not constitute legal, tax, accounting, or lending advice. Actual bank EMIs or tax invoices may vary due to lender rounding rules, processing fees, cess, or updated tax notifications.</p>

        <h2>Document &amp; File Processing</h2>
        <p>Always keep backup copies of important images and PDF documents before resizing, compressing, cropping, merging, or splitting files. Browser memory limits vary by device and operating system.</p>

        <h2>No Fabricated Endorsements</h2>
        <p>FreeToolsHub does not claim official endorsement by any bank, tax authority, browser vendor, or advertising network.</p>
      `,
    },
    {
      file: 'pages/sitemap.html',
      activeNav: '',
      title: 'HTML Sitemap — All Pages, Tools & Guides | FreeToolsHub',
      desc: 'Complete HTML sitemap of FreeToolsHub linking all 25 online tools, 5 categories, 8 practical guides, and essential site pages.',
      crumb: 'Sitemap',
      h1: 'HTML Sitemap',
      body: `
        <p>Navigate every tool, category, tutorial guide, and informational page on FreeToolsHub from one directory.</p>
        <div class="tool-grid-2" style="margin-top:24px;">
          ${CATEGORIES.map((c) => {
            const items = TOOLS.filter((t) => t.categorySlug === c.slug);
            return `
            <div class="sidebar-box" style="margin-bottom:0;">
              <h2 style="font-size:1.15rem;margin-top:0;"><a href="../tools/${c.slug}/index.html">${esc(c.name)}</a></h2>
              <ul class="sidebar-links">
                ${items.map((t) => `<li><a href="../tools/${t.slug}.html">${esc(t.name)}</a></li>`).join('\n                ')}
              </ul>
            </div>`;
          }).join('\n          ')}

          <div class="sidebar-box" style="margin-bottom:0;">
            <h2 style="font-size:1.15rem;margin-top:0;"><a href="../guides/index.html">Editorial Guides</a></h2>
            <ul class="sidebar-links">
              ${GUIDES.map((g) => `<li><a href="../guides/${g.slug}.html">${esc(g.title)}</a></li>`).join('\n              ')}
            </ul>
          </div>
        </div>

        <div class="sidebar-box" style="margin-top:20px;">
          <h2 style="font-size:1.15rem;margin-top:0;">Main &amp; Policy Pages</h2>
          <ul class="sidebar-links">
            <li><a href="../index.html">Homepage</a></li>
            <li><a href="../tools/index.html">All 25 Tools</a></li>
            <li><a href="./about.html">About FreeToolsHub</a></li>
            <li><a href="./contact.html">Contact</a></li>
            <li><a href="./privacy-policy.html">Privacy Policy</a></li>
            <li><a href="./terms.html">Terms of Use</a></li>
            <li><a href="./disclaimer.html">Disclaimer</a></li>
          </ul>
        </div>
      `,
    },
  ];

  for (const p of staticPages) {
    const mainHtml = `
      <div class="container container-narrow" style="padding-bottom:64px;">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li aria-current="page">${esc(p.crumb)}</li>
          </ol>
        </nav>
        <header class="tool-page-header">
          <h1>${esc(p.h1)}</h1>
        </header>
        <article class="prose">
          ${p.body}
        </article>
      </div>`;

    writePage(
      p.file,
      renderDocument({
        root: '../',
        title: p.title,
        description: p.desc,
        canonicalRel: `../${p.file}`,
        activeNav: p.activeNav,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '../index.html' },
              { '@type': 'ListItem', position: 2, name: p.crumb },
            ],
          },
        ],
        mainHtml,
      })
    );
  }

  // Custom 404.html
  const notFoundMain = `
    <section class="section">
      <div class="container container-narrow" style="text-align:center;">
        <p class="mono" style="color:var(--color-primary);font-weight:600;margin-bottom:8px;">404 — Page Not Found</p>
        <h1>We could not find that page</h1>
        <p class="section-subtitle" style="margin-inline:auto;margin-bottom:28px;">
          The link may be outdated or mistyped. Search for a tool below or return to the FreeToolsHub homepage.
        </p>
        <div class="toolbar" style="justify-content:center;margin-bottom:32px;">
          <a class="btn btn-primary" href="./index.html">Back to Homepage</a>
          <a class="btn btn-secondary" href="./tools/index.html">Browse All 25 Tools</a>
          <a class="btn btn-subtle" href="./pages/sitemap.html">Open HTML Sitemap</a>
        </div>
      </div>
    </section>`;

  writePage(
    '404.html',
    renderDocument({
      root: './',
      title: 'Page Not Found (404) | FreeToolsHub',
      description: 'The requested page could not be found on FreeToolsHub. Browse all 25 free online tools or return to the homepage.',
      canonicalRel: './404.html',
      activeNav: '',
      mainHtml: notFoundMain,
    })
  );
}

/* ==================== 6. XML SITEMAP ==================== */
function buildXmlSitemap() {
  const urls = [
    'index.html',
    'tools/index.html',
    ...CATEGORIES.map((c) => `tools/${c.slug}/index.html`),
    ...TOOLS.map((t) => `tools/${t.slug}.html`),
    'guides/index.html',
    ...GUIDES.map((g) => `guides/${g.slug}.html`),
    'pages/about.html',
    'pages/contact.html',
    'pages/privacy-policy.html',
    'pages/terms.html',
    'pages/disclaimer.html',
    'pages/sitemap.html',
  ];

  // Note: Update SITE_ORIGIN in scripts/generate-site.mjs once your GitHub Pages URL or custom domain is live.
  const SITE_ORIGIN = 'https://example.github.io/freetoolshub/';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Replace https://example.github.io/freetoolshub/ with your live GitHub Pages or custom domain URL before submitting to Google Search Console. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => {
    const priority = u === 'index.html' ? '1.0' : u.startsWith('tools/') && !u.endsWith('index.html') ? '0.9' : '0.8';
    return `  <url>\n    <loc>${SITE_ORIGIN}${u}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n')}
</urlset>\n`;

  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), xml, 'utf-8');
  return urls.length;
}

buildHomepage();
buildToolsDirectoryAndCategories();
buildToolPages();
buildGuidePages();
buildStaticPages();
const totalUrls = buildXmlSitemap();

console.log(`Generated FreeToolsHub static site: ${totalUrls} indexed HTML pages + 404.html + sitemap.xml`);
