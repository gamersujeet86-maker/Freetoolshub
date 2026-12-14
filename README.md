# FreeToolsHub

**Everything You Need. All in One Place.**

FreeToolsHub is a complete, static, privacy-first online utilities platform built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frontend frameworks, zero backend servers, and zero mandatory databases or API keys.

## Features

- **25 Functional Client-Side Tools** across 5 categories:
  - **Image Tools:** Image Compressor, Image Resizer, JPG to PNG Converter, PNG to JPG Converter, Image Cropper
  - **PDF Tools:** PDF Merger, PDF Splitter, PDF Compressor (honest lossless optimization), PDF Rotator, PDF Page Extractor
  - **Text Tools:** Word Counter, Case Converter, Text Diff Checker, Lorem Ipsum Generator, Text Reverser
  - **Developer Tools:** JSON Formatter (strict `JSON.parse`, never `eval()`), Base64 Encoder/Decoder, HTML Minifier, URL Encoder/Decoder, Color Picker (with WCAG contrast)
  - **Calculators:** Percentage Calculator, Age Calculator, GST Calculator (India CGST/SGST + inclusive/exclusive), Discount Calculator, EMI Calculator (with year-by-year amortization)
- **8 Original Editorial Guides** under `/guides/` with worked examples and internal tool links.
- **Site-Wide Vanilla JS Search** with live results, keyboard navigation (`ArrowDown`/`ArrowUp`/`Enter`/`Escape`), `Ctrl+K` modal shortcut, popular searches, and `localStorage` recently-used tools.
- **Technical SEO & Accessibility:** Unique titles/descriptions, semantic landmarks, OpenGraph/Twitter tags, JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `SoftwareApplication`, `Article`), XML + HTML sitemaps, `robots.txt`, custom `404.html`, and relative asset paths.

## External Libraries & Licenses

- **pdf-lib** (`assets/lib/pdf-lib.min.js`) — MIT License (`assets/lib/PDF-LIB-LICENSE.md`). Loaded only on the 5 PDF tool pages so PDF files are processed 100% locally in the visitor's browser without external uploads.
- **Google Fonts** — Plus Jakarta Sans, DM Sans, and JetBrains Mono with `display=swap` and system font fallbacks.

## Local Development & Verification

```bash
# Regenerate all static HTML pages & sitemap.xml after editing content modules
node scripts/generate-site.mjs

# Run deterministic unit tests for all pure calculators, text, dev, and validation utilities
npx --yes tsx --test tests/utilities.test.ts

# Start local preview server on port 3000
npm run dev
```

## Zero-Budget GitHub Pages Deployment

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) automatically packages all static files (`index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `manifest.json`, `ads.txt`, `favicon.svg`, `assets/`, `tools/`, `guides/`, `pages/`) and deploys to `https://<your-username>.github.io/<repo-name>/`.
5. Because every stylesheet, script, and page link uses relative paths (`./`, `../`, `../../`), the site works identically on project repositories (`username.github.io/repo`) and apex domains.

## Connecting a Custom Domain Later

*(Note: Custom domains such as `.com` or `.in` must be purchased from a domain registrar; GitHub Pages provides free HTTPS certificates once connected.)*

1. Purchase your domain from a registrar (e.g., Cloudflare Registrar, Namecheap, Porkbun).
2. In GitHub **Settings → Pages → Custom domain**, enter your domain (e.g., `freetoolshub.yourdomain.com` or `yourdomain.com`) and save.
3. Add DNS records at your registrar:
   - For apex domains (`yourdomain.com`): Create `A` records pointing to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
   - For `www` or subdomains: Create a `CNAME` record pointing to `<your-username>.github.io`.
4. Enable **Enforce HTTPS** in GitHub Pages settings once DNS propagates.
5. Update `SITE_ORIGIN` in `scripts/generate-site.mjs` and the `Sitemap:` URL in `robots.txt`, then re-run `node scripts/generate-site.mjs`.

## Google Search Console & GA4 Setup

1. **Google Search Console:** Add your deployed URL property in Search Console, copy the HTML meta verification token, uncomment the `<meta name="google-site-verification" ...>` tag in `scripts/generate-site.mjs`, regenerate pages, and submit `sitemap.xml`.
2. **Google Analytics 4 (Optional):** Add your verified `G-XXXXXXXXXX` Measurement ID to `SITE_CONFIG.ga4MeasurementId` in `assets/js/seo.js`. Analytics stays disabled unless configured and user consent (`fth_analytics_consent = 'granted'`) is present, respecting Do Not Track.

## Google AdSense Preparation

- Advertisement containers (`<div class="ad-slot" ... hidden></div>`) are placed cleanly below the hero, between homepage sections, inside long guides, and at the bottom of tool pages—never obstructing any tool workspace.
- All ad containers remain completely hidden until you receive real Google AdSense approval.
- After approval:
  1. Add your verified publisher entry to `/ads.txt`.
  2. Insert your approved AdSense script and publisher ID into `assets/js/seo.js` (`SITE_CONFIG.adsensePublisherId`).
