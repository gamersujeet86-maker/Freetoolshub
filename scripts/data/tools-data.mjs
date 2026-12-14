export const CATEGORIES = [
  {
    slug: 'image',
    name: 'Image Tools',
    shortDesc: 'Compress, resize, crop, and convert JPG, PNG, and WebP images right in your browser.',
    seoTitle: 'Free Online Image Tools — Compress, Resize & Convert | FreeToolsHub',
    seoDesc: 'Edit images locally without uploading files. Compress JPG/PNG/WebP, resize pixel dimensions, crop photos, and convert between JPG and PNG for free.',
  },
  {
    slug: 'pdf',
    name: 'PDF Tools',
    shortDesc: 'Merge, split, rotate, extract pages, and optimize PDF documents with local processing.',
    seoTitle: 'Free Online PDF Tools — Merge, Split, Rotate & Extract | FreeToolsHub',
    seoDesc: 'Process PDF files privately on your device using browser-local pdf-lib tools. Merge multiple PDFs, split by page ranges, rotate pages, and extract subsets.',
  },
  {
    slug: 'text',
    name: 'Text Tools',
    shortDesc: 'Count words, convert letter case, compare text differences, generate placeholder copy, and reverse text.',
    seoTitle: 'Free Online Text Tools — Word Counter, Case & Diff | FreeToolsHub',
    seoDesc: 'Analyze and transform text instantly in your browser. Count words and reading time, switch letter cases, highlight line diffs, and generate Lorem Ipsum.',
  },
  {
    slug: 'developer',
    name: 'Developer Tools',
    shortDesc: 'Format JSON, encode Base64 or URLs, minify HTML markup, and inspect accessible colors.',
    seoTitle: 'Free Developer Tools — JSON Formatter, Base64, HTML & Color | FreeToolsHub',
    seoDesc: 'Browser-based utilities for web developers. Validate and pretty-print JSON safely, encode UTF-8 Base64, minify HTML, encode URLs, and check color contrast.',
  },
  {
    slug: 'calculators',
    name: 'Calculators',
    shortDesc: 'Calculate percentages, exact age, Indian GST with CGST/SGST split, discounts, and loan EMI.',
    seoTitle: 'Free Online Calculators — GST, EMI, Percentage, Age & Discount | FreeToolsHub',
    seoDesc: 'Accurate everyday and financial calculators. Compute percentages, exact calendar age, inclusive or exclusive GST, shopping discounts, and loan EMI schedules.',
  },
];

export const TOOLS = [
  /* ======================= CATEGORY A: IMAGE TOOLS ======================= */
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    category: 'Image Tools',
    categorySlug: 'image',
    popular: true,
    needsPdfLib: false,
    shortDesc: 'Reduce JPG, PNG, and WebP file sizes in your browser with side-by-side preview.',
    seoTitle: 'Image Compressor Online — Shrink JPG, PNG & WebP | FreeToolsHub',
    seoDesc: 'Compress JPG, PNG, and WebP images directly in your browser. Adjust quality, inspect original vs compressed previews, and download smaller files privately.',
    intro: 'Shrink heavy JPG, PNG, and WebP files without sending photos to a remote server. Adjust the output quality slider, compare original and compressed results side by side, and download the optimized file.',
    guideSlug: 'how-to-compress-images-online',
    related: ['image-resizer', 'png-to-jpg', 'jpg-to-png'],
    workspaceHtml: `
      <div id="ic-dropzone" class="dropzone">
        <input id="ic-file" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Upload JPG, PNG, or WebP image">
        <span class="dropzone-title">Choose a JPG, PNG, or WebP image or drop it here</span>
        <span class="dropzone-sub">Processed locally on your device · Maximum 25 MB</span>
      </div>
      <div id="ic-alert" class="alert" role="alert" hidden></div>
      <div id="ic-controls" hidden>
        <div class="tool-form-grid" style="margin-top:20px;">
          <div class="field">
            <label for="ic-quality">Compression Quality: <strong id="ic-quality-val" class="tabular-nums">75%</strong></label>
            <input id="ic-quality" class="range-input" type="range" min="10" max="100" value="75">
            <span class="field-hint">Lower values produce smaller files; 70%–85% balances size and visual clarity.</span>
          </div>
          <div class="field">
            <label for="ic-format">Output Format</label>
            <select id="ic-format" class="select">
              <option value="auto">Auto (WebP for PNG, keep JPEG/WebP)</option>
              <option value="image/webp">WebP (best compression)</option>
              <option value="image/jpeg">JPEG (broad compatibility)</option>
            </select>
          </div>
        </div>
        <div class="toolbar">
          <button id="ic-compress-btn" type="button" class="btn btn-primary" disabled>Apply Compression</button>
          <button id="ic-download-btn" type="button" class="btn btn-secondary" disabled>Download Compressed Image</button>
        </div>
      </div>
      <div id="ic-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Original Size</span><span id="ic-orig-size" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Compressed Size</span><span id="ic-comp-size" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">Change</span><span id="ic-reduction" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Dimensions</span><span id="ic-orig-dims" class="metric-value">—</span></div>
        </div>
        <div class="preview-grid">
          <div class="preview-box">
            <h3>Original Image</h3>
            <img id="ic-orig-preview" alt="Original uploaded image preview">
          </div>
          <div class="preview-box">
            <h3>Compressed Output</h3>
            <img id="ic-comp-preview" alt="Compressed output image preview">
          </div>
        </div>
      </div>
    `,
    instructions: [
      'Click the upload area or drag a JPG, PNG, or WebP file from your device.',
      'Choose your preferred compression quality (75% is a balanced default for web publishing) and output format.',
      'Click Apply Compression to re-encode the image using your browser’s HTML5 Canvas encoder.',
      'Inspect the side-by-side preview and file-size metrics, then click Download Compressed Image.',
    ],
    example: 'Uploading a 2.4 MB camera JPEG and setting quality to 75% typically brings the file down to roughly 450 KB–650 KB while keeping natural edges intact for blog posts, emails, and e-commerce listings.',
    faqs: [
      { q: 'Are my photos uploaded to a server during compression?', a: 'No. FreeToolsHub reads your image into local browser memory via the File API and encodes it with HTML5 Canvas. Nothing leaves your device.' },
      { q: 'Why does compressing a PNG sometimes require WebP or JPEG output?', a: 'PNG is a lossless format that ignores lossy quality sliders. Switching a large PNG screenshot or photograph to WebP or JPEG lets the encoder remove imperceptible color detail for much smaller file sizes.' },
      { q: 'What happens if the output file is larger than my original?', a: 'We never report fake savings. If your source file was already heavily compressed, the tool clearly alerts you and recommends lowering the quality slider or choosing WebP.' },
    ],
  },
  {
    slug: 'image-resizer',
    name: 'Image Resizer',
    category: 'Image Tools',
    categorySlug: 'image',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Resize images to exact pixel dimensions with optional aspect ratio lock.',
    seoTitle: 'Image Resizer Online — Change Photo Width & Height | FreeToolsHub',
    seoDesc: 'Resize JPG, PNG, and WebP images to exact pixel dimensions in your browser. Keep aspect ratio locked or enter custom width and height.',
    intro: 'Scale images up or down to exact pixel widths and heights for websites, thumbnails, avatars, or application forms while keeping everything locally in your browser.',
    guideSlug: 'how-to-compress-images-online',
    related: ['image-compressor', 'image-cropper', 'png-to-jpg'],
    workspaceHtml: `
      <div id="ir-dropzone" class="dropzone">
        <input id="ir-file" type="file" accept="image/*" aria-label="Upload image to resize">
        <span class="dropzone-title">Select an image file or drop it here</span>
        <span class="dropzone-sub">Supports JPG, PNG, WebP, and GIF · Maximum 25 MB</span>
      </div>
      <div id="ir-alert" class="alert" role="alert" hidden></div>
      <div id="ir-controls" hidden>
        <p id="ir-orig-info" class="field-hint" style="margin-top:16px;"></p>
        <div class="tool-form-grid">
          <div class="field">
            <label for="ir-width">Width (px)</label>
            <input id="ir-width" class="input tabular-nums" type="number" min="1" max="10000">
          </div>
          <div class="field">
            <label for="ir-height">Height (px)</label>
            <input id="ir-height" class="input tabular-nums" type="number" min="1" max="10000">
          </div>
        </div>
        <div class="tool-form-grid">
          <div class="field">
            <label><input id="ir-lock" type="checkbox" checked> Maintain original aspect ratio</label>
            <span class="field-hint">Automatically adjusts height when you change width, preventing stretched images.</span>
          </div>
          <div class="field">
            <label for="ir-format">Export Format</label>
            <select id="ir-format" class="select">
              <option value="image/png">PNG</option>
              <option value="image/jpeg">JPEG</option>
              <option value="image/webp">WebP</option>
            </select>
          </div>
        </div>
        <div class="toolbar">
          <button id="ir-resize-btn" type="button" class="btn btn-primary" disabled>Resize Image</button>
          <button id="ir-download-btn" type="button" class="btn btn-secondary" disabled>Download Resized Image</button>
        </div>
      </div>
      <div id="ir-results" hidden>
        <div class="preview-box">
          <h3>Resized Preview</h3>
          <p id="ir-result-meta" class="field-hint"></p>
          <img id="ir-preview" alt="Resized image preview">
        </div>
      </div>
    `,
    instructions: [
      'Upload an image from your computer or phone. Its original dimensions will fill automatically.',
      'Enter a new Width or Height in pixels. Keep "Maintain original aspect ratio" checked to avoid distortion.',
      'Select your preferred export format (PNG, JPEG, or WebP) and click Resize Image.',
      'Review the resized preview and click Download Resized Image.',
    ],
    example: 'To prepare a 4000 × 3000 px photo for a blog hero container, leave aspect ratio locked and type 1200 into Width — Height updates automatically to 900 px.',
    faqs: [
      { q: 'Does resizing reduce image quality?', a: 'Downscaling an image preserves sharpness cleanly using high-quality Canvas smoothing. Enlarging a very small photo beyond its native resolution may appear softer because new pixels must be interpolated.' },
      { q: 'What is the largest image dimension supported?', a: 'You can resize images up to 10,000 × 10,000 pixels, subject to available browser memory on your device.' },
    ],
  },
  {
    slug: 'jpg-to-png',
    name: 'JPG to PNG Converter',
    category: 'Image Tools',
    categorySlug: 'image',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Convert JPG and JPEG photos into lossless PNG files locally using Canvas.',
    seoTitle: 'JPG to PNG Converter Online — Free Browser Tool | FreeToolsHub',
    seoDesc: 'Convert JPG and JPEG files into lossless PNG images directly in your browser using HTML5 Canvas. Fast, private, and free without sign-up.',
    intro: 'Turn JPG or JPEG photographs into standard lossless PNG files directly inside your browser for editing software, design templates, or platforms that require PNG assets.',
    guideSlug: 'how-to-convert-png-to-jpg',
    related: ['png-to-jpg', 'image-compressor', 'image-resizer'],
    workspaceHtml: `
      <div id="j2p-dropzone" class="dropzone">
        <input id="j2p-file" type="file" accept="image/jpeg,.jpg,.jpeg" aria-label="Upload JPG image to convert to PNG">
        <span class="dropzone-title">Select a JPG or JPEG image or drop it here</span>
        <span class="dropzone-sub">Converted locally with HTML5 Canvas · Maximum 25 MB</span>
      </div>
      <div id="j2p-alert" class="alert" role="alert" hidden></div>
      <div class="toolbar">
        <button id="j2p-convert-btn" type="button" class="btn btn-primary" disabled>Convert to PNG</button>
        <button id="j2p-download-btn" type="button" class="btn btn-secondary" disabled>Download PNG</button>
      </div>
      <div id="j2p-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Original JPG Size</span><span id="j2p-orig-size" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Converted PNG Size</span><span id="j2p-out-size" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">Dimensions</span><span id="j2p-dims" class="metric-value">—</span></div>
        </div>
        <div class="preview-box">
          <h3>Converted PNG Preview</h3>
          <img id="j2p-preview" alt="Converted PNG preview">
        </div>
      </div>
    `,
    instructions: [
      'Upload a .jpg or .jpeg image using the file selector or drag-and-drop area.',
      'The converter draws the image at full native resolution onto an HTML5 Canvas and exports a lossless PNG file.',
      'Verify the preview and file dimensions, then click Download PNG.',
    ],
    example: 'Convert a 1920 × 1080 JPEG slide background into a PNG so subsequent edits in a graphics editor do not introduce repeated JPEG compression artifacts.',
    faqs: [
      { q: 'Why is the converted PNG file larger than the original JPG?', a: 'JPG uses lossy compression whereas PNG stores pixel data losslessly. A PNG created from a photographic JPG is normally larger because it avoids further quality loss.' },
      { q: 'Will converting JPG to PNG automatically remove the background?', a: 'No. Standard JPG images do not contain transparency data, so converting the container format preserves all existing opaque pixels.' },
    ],
  },
  {
    slug: 'png-to-jpg',
    name: 'PNG to JPG Converter',
    category: 'Image Tools',
    categorySlug: 'image',
    popular: true,
    needsPdfLib: false,
    shortDesc: 'Convert transparent PNG graphics to JPG with a customizable background color.',
    seoTitle: 'PNG to JPG Converter Online — Custom Background Fill | FreeToolsHub',
    seoDesc: 'Convert PNG images to lightweight JPG files locally in your browser. Choose a custom background color for transparent areas and adjust output quality.',
    intro: 'Convert heavy PNG screenshots and graphics into lightweight JPG images. Pick any background color to cleanly fill transparent pixels before exporting.',
    guideSlug: 'how-to-convert-png-to-jpg',
    related: ['jpg-to-png', 'image-compressor', 'image-resizer'],
    workspaceHtml: `
      <div id="p2j-dropzone" class="dropzone">
        <input id="p2j-file" type="file" accept="image/png,.png" aria-label="Upload PNG image to convert to JPG">
        <span class="dropzone-title">Select a PNG file or drop it here</span>
        <span class="dropzone-sub">Transparent areas are filled with your chosen background color · Max 25 MB</span>
      </div>
      <div id="p2j-alert" class="alert" role="alert" hidden></div>
      <div id="p2j-controls" hidden>
        <div class="tool-form-grid" style="margin-top:20px;">
          <div class="field">
            <label for="p2j-bg">Background Fill Color (for transparency)</label>
            <input id="p2j-bg" class="input" type="color" value="#FFFFFF" style="height:44px;padding:4px;">
          </div>
          <div class="field">
            <label for="p2j-quality">JPG Quality: <strong id="p2j-quality-val" class="tabular-nums">90%</strong></label>
            <input id="p2j-quality" class="range-input" type="range" min="40" max="100" value="90">
          </div>
        </div>
        <div class="toolbar">
          <button id="p2j-convert-btn" type="button" class="btn btn-primary" disabled>Convert to JPG</button>
          <button id="p2j-download-btn" type="button" class="btn btn-secondary" disabled>Download JPG</button>
        </div>
      </div>
      <div id="p2j-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Original PNG Size</span><span id="p2j-orig-size" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Converted JPG Size</span><span id="p2j-out-size" class="metric-value metric-value-accent">—</span></div>
        </div>
        <div class="preview-box">
          <h3>Converted JPG Preview</h3>
          <img id="p2j-preview" alt="Converted JPG preview">
        </div>
      </div>
    `,
    instructions: [
      'Upload a PNG file from your device.',
      'Select a background color (white #FFFFFF by default) to replace transparent areas, since JPG does not support alpha transparency.',
      'Adjust the JPG quality slider if you need a smaller file size, then click Convert to JPG and Download JPG.',
    ],
    example: 'Upload a transparent product logo PNG, set the background color to #FFFFFF, and export a compact JPG suitable for portals that reject PNG uploads.',
    faqs: [
      { q: 'Why do I need to pick a background color when converting PNG to JPG?', a: 'The JPEG standard has no transparency channel. Filling the canvas with a chosen solid color prevents transparent regions from turning black.' },
      { q: 'How much space can PNG to JPG save?', a: 'For screenshots and photographic PNGs, converting to 85%–90% JPG frequently reduces file size by 60% to 85%.' },
    ],
  },
  {
    slug: 'image-cropper',
    name: 'Image Cropper',
    category: 'Image Tools',
    categorySlug: 'image',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Select exact crop coordinates or aspect presets and download cropped images.',
    seoTitle: 'Image Cropper Online — Exact Pixel & Aspect Ratio Crop | FreeToolsHub',
    seoDesc: 'Crop JPG, PNG, and WebP images to exact pixel coordinates or 1:1, 4:3, and 16:9 aspect ratios locally in your browser with instant preview.',
    intro: 'Trim unwanted edges from photos and screenshots using exact pixel coordinates or one-click aspect ratio presets, with live visual crop framing.',
    guideSlug: 'how-to-compress-images-online',
    related: ['image-resizer', 'image-compressor', 'png-to-jpg'],
    workspaceHtml: `
      <div id="crop-dropzone" class="dropzone">
        <input id="crop-file" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Upload image to crop">
        <span class="dropzone-title">Select a JPG, PNG, or WebP image to crop</span>
        <span class="dropzone-sub">Local browser cropping · Maximum 25 MB</span>
      </div>
      <div id="crop-alert" class="alert" role="alert" hidden></div>
      <div id="crop-workspace" hidden>
        <p id="crop-natural-info" class="field-hint" style="margin-top:16px;"></p>
        <div class="toolbar">
          <button type="button" class="btn btn-subtle btn-sm" data-crop-preset="1:1">1:1 Square</button>
          <button type="button" class="btn btn-subtle btn-sm" data-crop-preset="16:9">16:9 Widescreen</button>
          <button type="button" class="btn btn-subtle btn-sm" data-crop-preset="4:3">4:3 Standard</button>
          <button type="button" class="btn btn-subtle btn-sm" data-crop-preset="full">Reset Full</button>
        </div>
        <div class="tool-form-grid">
          <div class="field"><label for="crop-x">Start X (px)</label><input id="crop-x" class="input tabular-nums" type="number" min="0"></div>
          <div class="field"><label for="crop-y">Start Y (px)</label><input id="crop-y" class="input tabular-nums" type="number" min="0"></div>
          <div class="field"><label for="crop-w">Crop Width (px)</label><input id="crop-w" class="input tabular-nums" type="number" min="1"></div>
          <div class="field"><label for="crop-h">Crop Height (px)</label><input id="crop-h" class="input tabular-nums" type="number" min="1"></div>
        </div>
        <div class="preview-box" style="margin-bottom:16px;">
          <h3>Crop Selection Guide</h3>
          <canvas id="crop-source-canvas" aria-label="Interactive crop frame preview"></canvas>
        </div>
        <div class="toolbar">
          <button id="crop-apply-btn" type="button" class="btn btn-primary" disabled>Apply Crop</button>
          <button id="crop-download-btn" type="button" class="btn btn-secondary" disabled>Download Cropped PNG</button>
        </div>
      </div>
      <div id="crop-results" hidden>
        <div class="preview-box">
          <h3>Cropped Output</h3>
          <p id="crop-out-info" class="field-hint"></p>
          <img id="crop-preview" alt="Cropped image result">
        </div>
      </div>
    `,
    instructions: [
      'Upload any JPG, PNG, or WebP image.',
      'Click an aspect preset (1:1, 16:9, 4:3) or adjust the Start X, Start Y, Width, and Height fields to position the highlighted purple crop frame.',
      'Click Apply Crop to generate the cropped image, inspect the preview, and click Download Cropped PNG.',
    ],
    example: 'On a 1600 × 900 screenshot, click the 1:1 Square preset to center a 900 × 900 square frame (X: 350, Y: 0) for a crisp profile avatar.',
    faqs: [
      { q: 'Does cropping modify my original file?', a: 'No. Your original file on disk is never modified; the browser exports a new cropped PNG file when you download.' },
      { q: 'What happens if I type coordinates outside the image size?', a: 'The cropper validates all coordinates against the image’s natural width and height and displays a clear error message if the region exceeds bounds.' },
    ],
  },

  /* ======================= CATEGORY B: PDF TOOLS ======================= */
  {
    slug: 'pdf-merger',
    name: 'PDF Merger',
    category: 'PDF Tools',
    categorySlug: 'pdf',
    popular: true,
    needsPdfLib: true,
    shortDesc: 'Combine multiple PDF documents into a single file with easy reordering.',
    seoTitle: 'PDF Merger Online — Combine PDF Files Privately | FreeToolsHub',
    seoDesc: 'Merge multiple PDF files into one document directly in your browser using pdf-lib. Reorder files, check page counts, and download with zero server uploads.',
    intro: 'Combine two or more PDF documents into a single ordered PDF directly on your device. Reorder files up or down before merging—your documents never leave your browser.',
    guideSlug: 'how-to-merge-pdf-files',
    related: ['pdf-splitter', 'pdf-page-extractor', 'pdf-rotator'],
    workspaceHtml: `
      <div id="pm-dropzone" class="dropzone">
        <input id="pm-file" type="file" accept="application/pdf,.pdf" multiple aria-label="Upload multiple PDF files to merge">
        <span class="dropzone-title">Select 2 or more PDF files or drop them here</span>
        <span class="dropzone-sub">Powered locally by pdf-lib (MIT License) · Max 50 MB per file</span>
      </div>
      <div id="pm-alert" class="alert" role="alert" hidden></div>
      <ul id="pm-list" class="file-list" aria-label="Selected PDF files in merge order"></ul>
      <div class="toolbar">
        <button id="pm-merge-btn" type="button" class="btn btn-primary" disabled>Merge PDFs</button>
        <button id="pm-download-btn" type="button" class="btn btn-secondary" disabled>Download Merged PDF</button>
        <button id="pm-clear-btn" type="button" class="btn btn-subtle" disabled>Clear List</button>
      </div>
      <div id="pm-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Merged Pages</span><span id="pm-out-pages" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">Output File Size</span><span id="pm-out-size" class="metric-value">—</span></div>
        </div>
      </div>
    `,
    instructions: [
      'Click the upload box or drag multiple PDF documents into the dropzone. You can add additional files across multiple selections.',
      'Use the Up, Down, and Remove buttons next to each document to set the exact final page sequence.',
      'Click Merge PDFs to assemble the combined document locally in browser memory, then click Download Merged PDF.',
    ],
    example: 'Select a 1-page cover letter PDF and a 2-page resume PDF, confirm the cover letter is listed first, and merge them into a single 3-page application packet.',
    faqs: [
      { q: 'Are my confidential PDFs uploaded anywhere?', a: 'No. Merging runs completely inside your browser using the open-source pdf-lib library bundled directly with this site.' },
      { q: 'Why did a password-protected PDF fail to load?', a: 'Encrypted PDFs require unlocking before their pages can be copied. Unlock the document first in your PDF viewer, then merge it here.' },
    ],
  },
  {
    slug: 'pdf-splitter',
    name: 'PDF Splitter',
    category: 'PDF Tools',
    categorySlug: 'pdf',
    popular: false,
    needsPdfLib: true,
    shortDesc: 'Split a PDF by custom page ranges and download each exported document.',
    seoTitle: 'PDF Splitter Online — Split PDF by Page Ranges | FreeToolsHub',
    seoDesc: 'Split a PDF into separate files by custom page ranges directly in your browser. Define one or multiple ranges separated by semicolons and download instantly.',
    intro: 'Divide a multi-page PDF into separate smaller documents by specifying exact page ranges. Separate multiple output parts with semicolons to generate several PDFs in one pass.',
    guideSlug: 'how-to-merge-pdf-files',
    related: ['pdf-page-extractor', 'pdf-merger', 'pdf-rotator'],
    workspaceHtml: `
      <div id="ps-dropzone" class="dropzone">
        <input id="ps-file" type="file" accept="application/pdf,.pdf" aria-label="Upload PDF file to split">
        <span class="dropzone-title">Choose a PDF document to split</span>
        <span class="dropzone-sub">Local browser processing via pdf-lib · Max 50 MB</span>
      </div>
      <div id="ps-alert" class="alert" role="alert" hidden></div>
      <div id="ps-controls" hidden>
        <p id="ps-file-info" class="field-hint" style="margin-top:16px;"></p>
        <div class="field">
          <label for="ps-ranges">Page Ranges (separate multiple output PDFs with semicolons)</label>
          <input id="ps-ranges" class="input mono" type="text" placeholder="Example: 1-3; 4-6; 7, 9">
          <span class="field-hint">Example: "1-2; 3-5" creates two downloadable PDF files.</span>
        </div>
        <div class="toolbar">
          <button id="ps-split-btn" type="button" class="btn btn-primary" disabled>Split PDF</button>
        </div>
      </div>
      <div id="ps-results" hidden>
        <h3>Exported PDF Files</h3>
        <ul id="ps-results-list" class="file-list"></ul>
      </div>
    `,
    instructions: [
      'Upload the PDF file you want to split. The tool reads and displays its exact page count.',
      'Enter your desired page ranges. Use commas inside a single output file (e.g., 1, 3-4) and semicolons to create multiple separate PDF outputs (e.g., 1-2; 3-5).',
      'Click Split PDF and download each generated document individually.',
    ],
    example: 'For a 10-page quarterly report, entering "1-3; 4-10" splits the executive summary (pages 1–3) into part 1 and the financial appendix (pages 4–10) into part 2.',
    faqs: [
      { q: 'Can I split a PDF into non-contiguous pages?', a: 'Yes. Entering "1, 4, 8-10" produces a single PDF containing only pages 1, 4, 8, 9, and 10 in that order.' },
      { q: 'What happens if I type a page number larger than the document length?', a: 'The range parser validates every number against the PDF’s actual page count and highlights the out-of-range page before splitting.' },
    ],
  },
  {
    slug: 'pdf-compressor',
    name: 'PDF Compressor',
    category: 'PDF Tools',
    categorySlug: 'pdf',
    popular: false,
    needsPdfLib: true,
    shortDesc: 'Safely rewrite and strip unused PDF object overhead locally with honest reporting.',
    seoTitle: 'PDF Compressor Online — Safe Local PDF Optimizer | FreeToolsHub',
    seoDesc: 'Optimize PDF structure locally by rebuilding page trees with object streams and optional metadata cleanup. Honest reporting without fake compression.',
    intro: 'Optimize a PDF locally by rebuilding its document structure with compressed object streams and optionally stripping unused metadata—with completely transparent size reporting.',
    guideSlug: 'how-to-merge-pdf-files',
    related: ['pdf-merger', 'pdf-splitter', 'image-compressor'],
    workspaceHtml: `
      <div id="pc-dropzone" class="dropzone">
        <input id="pc-file" type="file" accept="application/pdf,.pdf" aria-label="Upload PDF file to optimize">
        <span class="dropzone-title">Select a PDF document to optimize locally</span>
        <span class="dropzone-sub">Lossless structural optimization via pdf-lib · Max 50 MB</span>
      </div>
      <div id="pc-alert" class="alert" role="alert" hidden></div>
      <div class="alert alert-info">
        How this works: This browser tool performs safe lossless optimization (rebuilding cross-reference tables, using compressed object streams, and removing orphaned objects or metadata). PDFs dominated by already-compressed scanned photos cannot shrink dramatically without lossy image downsampling—we always report the exact real result.
      </div>
      <div id="pc-controls" hidden>
        <div class="field" style="margin-top:16px;">
          <label><input id="pc-strip-meta" type="checkbox" checked> Remove document metadata (title, author, producer tags)</label>
        </div>
        <div class="toolbar">
          <button id="pc-run-btn" type="button" class="btn btn-primary" disabled>Optimize PDF</button>
          <button id="pc-download-btn" type="button" class="btn btn-secondary" disabled>Download Optimized PDF</button>
        </div>
      </div>
      <div id="pc-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Original Size</span><span id="pc-orig-size" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Optimized Size</span><span id="pc-opt-size" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">Size Change</span><span id="pc-diff" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Pages</span><span id="pc-page-count" class="metric-value">—</span></div>
        </div>
      </div>
    `,
    instructions: [
      'Upload a PDF file from your device.',
      'Choose whether to strip optional document metadata such as author and producer tags.',
      'Click Optimize PDF to rebuild the PDF cleanly using compressed object streams.',
      'Review the exact before/after file sizes. If the optimized file is smaller, click Download Optimized PDF.',
    ],
    example: 'PDFs saved incrementally by desktop editors often accumulate outdated revision history and orphaned objects. Rebuilding those pages into a fresh document strips that unused overhead without touching text sharpness.',
    faqs: [
      { q: 'Why did my scanned PDF barely shrink or stay the same size?', a: 'Scanned PDFs consist mostly of embedded JPEG images. Shrinking them substantially requires rasterizing and re-compressing images at lower DPI, which degrades visual sharpness. This tool prioritizes lossless safety and tells you honestly when further shrinkage is not possible without quality loss.' },
      { q: 'Does this tool ever fake compression numbers?', a: 'Never. Both sizes are measured directly from the actual input file and output Blob bytes.' },
    ],
  },
  {
    slug: 'pdf-rotator',
    name: 'PDF Rotator',
    category: 'PDF Tools',
    categorySlug: 'pdf',
    popular: false,
    needsPdfLib: true,
    shortDesc: 'Rotate all or selected PDF pages by 90, 180, or 270 degrees locally.',
    seoTitle: 'PDF Rotator Online — Rotate Specific PDF Pages | FreeToolsHub',
    seoDesc: 'Rotate all pages or chosen page numbers in a PDF by 90°, 180°, or 270° directly in your browser. Fast, private, and free without file uploads.',
    intro: 'Fix sideways scans or upside-down landscape charts by rotating every page or only specific page numbers inside a PDF, then save the corrected document immediately.',
    guideSlug: 'how-to-merge-pdf-files',
    related: ['pdf-page-extractor', 'pdf-splitter', 'pdf-merger'],
    workspaceHtml: `
      <div id="pr-dropzone" class="dropzone">
        <input id="pr-file" type="file" accept="application/pdf,.pdf" aria-label="Upload PDF file to rotate">
        <span class="dropzone-title">Select a PDF file to rotate pages</span>
        <span class="dropzone-sub">Processed locally via pdf-lib · Max 50 MB</span>
      </div>
      <div id="pr-alert" class="alert" role="alert" hidden></div>
      <div id="pr-controls" hidden>
        <p id="pr-file-info" class="field-hint" style="margin-top:16px;"></p>
        <div class="tool-form-grid">
          <div class="field">
            <label for="pr-scope">Pages to Rotate</label>
            <select id="pr-scope" class="select">
              <option value="all">All pages</option>
              <option value="custom">Specific page numbers / ranges</option>
            </select>
          </div>
          <div class="field">
            <label for="pr-angle">Rotation Angle</label>
            <select id="pr-angle" class="select">
              <option value="90">90° Clockwise</option>
              <option value="180">180° (Upside Down)</option>
              <option value="270">270° Clockwise (90° Counter-Clockwise)</option>
            </select>
          </div>
        </div>
        <div id="pr-pages-wrap" class="field" hidden>
          <label for="pr-pages">Target Pages (e.g., 2, 4-6)</label>
          <input id="pr-pages" class="input mono" type="text" placeholder="1, 3-5">
        </div>
        <div class="toolbar">
          <button id="pr-run-btn" type="button" class="btn btn-primary" disabled>Rotate Pages</button>
          <button id="pr-download-btn" type="button" class="btn btn-secondary" disabled>Download Rotated PDF</button>
        </div>
      </div>
      <div id="pr-results" hidden>
        <p id="pr-out-info" class="field-hint"></p>
      </div>
    `,
    instructions: [
      'Upload the PDF containing sideways or inverted pages.',
      'Choose whether to rotate All pages or Specific page numbers (for example, pages 2 and 5).',
      'Select 90°, 180°, or 270° clockwise rotation and click Rotate Pages.',
      'Click Download Rotated PDF to save the updated file.',
    ],
    example: 'If page 3 of a 6-page scanned contract was fed sideways into a scanner, choose Specific page numbers, enter "3", select 90° Clockwise, and export the fixed contract.',
    faqs: [
      { q: 'Does rotating pages change text quality or make text unselectable?', a: 'No. Rotation updates the native PDF page rotation metadata without rasterizing text or vector graphics.' },
      { q: 'Can I rotate only one page in a multi-page file?', a: 'Yes. Switch "Pages to Rotate" to "Specific page numbers / ranges" and type the single page number.' },
    ],
  },
  {
    slug: 'pdf-page-extractor',
    name: 'PDF Page Extractor',
    category: 'PDF Tools',
    categorySlug: 'pdf',
    popular: false,
    needsPdfLib: true,
    shortDesc: 'Pick specific page numbers from a PDF and save them as a brand-new file.',
    seoTitle: 'PDF Page Extractor Online — Save Selected PDF Pages | FreeToolsHub',
    seoDesc: 'Extract specific pages from any PDF into a clean new document locally in your browser. Choose individual page numbers or ranges and download immediately.',
    intro: 'Pull only the pages you need from a long manual, bank statement, or report and save them as a standalone PDF without uploading sensitive files online.',
    guideSlug: 'how-to-merge-pdf-files',
    related: ['pdf-splitter', 'pdf-merger', 'pdf-rotator'],
    workspaceHtml: `
      <div id="pe-dropzone" class="dropzone">
        <input id="pe-file" type="file" accept="application/pdf,.pdf" aria-label="Upload PDF to extract pages from">
        <span class="dropzone-title">Select a PDF file to extract pages from</span>
        <span class="dropzone-sub">Processed locally via pdf-lib · Max 50 MB</span>
      </div>
      <div id="pe-alert" class="alert" role="alert" hidden></div>
      <div id="pe-controls" hidden>
        <p id="pe-file-info" class="field-hint" style="margin-top:16px;"></p>
        <div class="field">
          <label for="pe-pages">Pages to Extract (comma-separated numbers or ranges)</label>
          <input id="pe-pages" class="input mono" type="text" placeholder="Example: 1, 3, 5-7">
        </div>
        <div class="toolbar">
          <button id="pe-extract-btn" type="button" class="btn btn-primary" disabled>Extract Selected Pages</button>
          <button id="pe-download-btn" type="button" class="btn btn-secondary" disabled>Download Extracted PDF</button>
        </div>
      </div>
      <div id="pe-results" hidden>
        <p id="pe-out-info" class="field-hint"></p>
      </div>
    `,
    instructions: [
      'Upload the source PDF file from your device.',
      'Enter the exact page numbers or ranges you want to pull out (for example: 1, 4, 7-9).',
      'Click Extract Selected Pages to build a new PDF containing only those pages.',
      'Click Download Extracted PDF to save the file.',
    ],
    example: 'From a 40-page insurance policy, enter "1, 2, 14" to extract just the summary sheet and coverage table for quick sharing.',
    faqs: [
      { q: 'Does extracting pages alter my original PDF?', a: 'No. Your original file stays untouched on your device and a new PDF containing only the chosen pages is downloaded.' },
      { q: 'How is Page Extractor different from PDF Splitter?', a: 'PDF Page Extractor pulls chosen pages into one clean output PDF, whereas PDF Splitter lets you produce multiple separate PDF files from semicolon-delimited ranges.' },
    ],
  },

  /* ======================= CATEGORY C: TEXT TOOLS ======================= */
  {
    slug: 'word-counter',
    name: 'Word Counter',
    category: 'Text Tools',
    categorySlug: 'text',
    popular: true,
    needsPdfLib: false,
    shortDesc: 'Count words, characters, sentences, paragraphs, and estimated reading time.',
    seoTitle: 'Word Counter Online — Words, Characters & Reading Time | FreeToolsHub',
    seoDesc: 'Count words, characters with and without spaces, sentences, paragraphs, and reading time in real time. Fast, distraction-free browser word counter.',
    intro: 'Paste or write your draft below to inspect live word count, character totals (with and without spaces), sentence count, paragraph count, and estimated reading time.',
    guideSlug: 'how-to-count-words-online',
    related: ['case-converter', 'text-diff-checker', 'lorem-ipsum-generator'],
    workspaceHtml: `
      <div class="metrics-row">
        <div class="metric-box"><span class="metric-label">Words</span><span id="wc-words" class="metric-value metric-value-accent">0</span></div>
        <div class="metric-box"><span class="metric-label">Characters</span><span id="wc-chars" class="metric-value">0</span></div>
        <div class="metric-box"><span class="metric-label">No Spaces</span><span id="wc-chars-ns" class="metric-value">0</span></div>
        <div class="metric-box"><span class="metric-label">Sentences</span><span id="wc-sentences" class="metric-value">0</span></div>
        <div class="metric-box"><span class="metric-label">Paragraphs</span><span id="wc-paragraphs" class="metric-value">0</span></div>
        <div class="metric-box"><span class="metric-label">Reading Time</span><span id="wc-read-time" class="metric-value">0 min</span></div>
      </div>
      <div class="field">
        <label for="wc-input">Enter or paste your text</label>
        <textarea id="wc-input" class="textarea" rows="8" placeholder="Start typing or paste an article, essay, or meta description..."></textarea>
      </div>
      <div class="toolbar">
        <button id="wc-sample" type="button" class="btn btn-subtle">Load Sample Text</button>
        <button id="wc-copy" type="button" class="btn btn-secondary">Copy Stats</button>
        <button id="wc-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
    `,
    instructions: [
      'Type directly into the editor or paste text from a document, email, or CMS.',
      'All six metrics update instantaneously on every keystroke without sending your text over the network.',
      'Use Copy Stats to copy a formatted one-line summary for editorial checklists or client reports.',
    ],
    example: 'Checking an SEO meta description before publishing: paste your draft and confirm Characters stays between 120 and 160 so search engines do not truncate the snippet.',
    faqs: [
      { q: 'How is estimated reading time calculated?', a: 'Reading time uses an average silent reading speed of 200 words per minute, rounding short texts under 200 words to "< 1 min".' },
      { q: 'Is the text I paste stored anywhere?', a: 'No. Word counting runs purely in JavaScript inside your browser tab and is cleared as soon as you refresh or clear the box.' },
    ],
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    category: 'Text Tools',
    categorySlug: 'text',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Switch text between UPPERCASE, lowercase, Title Case, Sentence case, and Toggle Case.',
    seoTitle: 'Case Converter Online — Uppercase, Title & Sentence Case | FreeToolsHub',
    seoDesc: 'Convert text instantly to UPPERCASE, lowercase, Title Case, Sentence case, or tOGGLE cASE directly in your browser and copy the clean output.',
    intro: 'Fix accidental Caps Lock typing, normalize headlines into Title Case, or format paragraphs into clean Sentence case in one click.',
    guideSlug: 'how-to-count-words-online',
    related: ['word-counter', 'text-reverser', 'text-diff-checker'],
    workspaceHtml: `
      <div id="cc-alert" class="alert" role="alert" hidden></div>
      <div class="tool-grid-2">
        <div class="field">
          <label for="cc-input">Input Text</label>
          <textarea id="cc-input" class="textarea" rows="7" placeholder="Paste or type text to transform..."></textarea>
        </div>
        <div class="field">
          <label for="cc-output">Converted Output</label>
          <textarea id="cc-output" class="textarea" rows="7" readonly placeholder="Converted text appears here..."></textarea>
        </div>
      </div>
      <div class="toolbar">
        <button type="button" class="btn btn-primary" data-case-mode="upper">UPPERCASE</button>
        <button type="button" class="btn btn-secondary" data-case-mode="lower">lowercase</button>
        <button type="button" class="btn btn-secondary" data-case-mode="title">Title Case</button>
        <button type="button" class="btn btn-secondary" data-case-mode="sentence">Sentence case</button>
        <button type="button" class="btn btn-secondary" data-case-mode="toggle">tOGGLE cASE</button>
        <button id="cc-copy" type="button" class="btn btn-subtle">Copy Output</button>
        <button id="cc-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
    `,
    instructions: [
      'Paste or type your text into the Input Text box.',
      'Click UPPERCASE, lowercase, Title Case, Sentence case, or tOGGLE cASE.',
      'Review the transformed result in the output box and click Copy Output.',
    ],
    example: 'Input: "free online tools for EVERYDAY tasks." → Title Case produces "Free Online Tools For Everyday Tasks." and Sentence case produces "Free online tools for everyday tasks."',
    faqs: [
      { q: 'Does Case Converter preserve line breaks and punctuation?', a: 'Yes. Line breaks, numbers, and punctuation stay intact while letter capitalization is transformed.' },
      { q: 'What is Toggle Case useful for?', a: 'Toggle Case flips every uppercase letter to lowercase and vice versa—handy if you accidentally typed a paragraph with Caps Lock enabled.' },
    ],
  },
  {
    slug: 'text-diff-checker',
    name: 'Text Diff Checker',
    category: 'Text Tools',
    categorySlug: 'text',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Compare two text inputs line by line and inspect additions and removals.',
    seoTitle: 'Text Diff Checker Online — Compare Two Texts Side by Side | FreeToolsHub',
    seoDesc: 'Compare two versions of text, code, or configuration files in your browser. Highlight line additions (+) and removals (−) with difference statistics.',
    intro: 'Spot exact line-by-line additions and removals between two drafts, configuration snippets, or CSV exports using an accessible longest-common-subsequence diff view.',
    guideSlug: 'how-to-count-words-online',
    related: ['word-counter', 'json-formatter', 'case-converter'],
    workspaceHtml: `
      <div id="td-alert" class="alert" role="alert" hidden></div>
      <div class="tool-grid-2">
        <div class="field">
          <label for="td-left">Original Text</label>
          <textarea id="td-left" class="textarea textarea-code" rows="8" placeholder="Paste the original version here..."></textarea>
        </div>
        <div class="field">
          <label for="td-right">Modified Text</label>
          <textarea id="td-right" class="textarea textarea-code" rows="8" placeholder="Paste the updated version here..."></textarea>
        </div>
      </div>
      <div class="toolbar">
        <button id="td-compare" type="button" class="btn btn-primary">Compare Texts</button>
        <button id="td-sample" type="button" class="btn btn-subtle">Load Sample</button>
        <button id="td-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
      <div id="td-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Added Lines (+)</span><span id="td-added" class="metric-value">0</span></div>
          <div class="metric-box"><span class="metric-label">Removed Lines (−)</span><span id="td-removed" class="metric-value">0</span></div>
          <div class="metric-box"><span class="metric-label">Unchanged Lines</span><span id="td-unchanged" class="metric-value">0</span></div>
        </div>
        <div id="td-output" class="diff-output" role="region" aria-label="Line-by-line text comparison result"></div>
      </div>
    `,
    instructions: [
      'Paste the older version into Original Text and the revised version into Modified Text.',
      'Click Compare Texts to compute the exact line-by-line diff.',
      'Added lines are marked with "+" and green shading; removed lines are marked with "−" and red shading so changes remain clear without relying on color alone.',
    ],
    example: 'Compare two revisions of a privacy policy or .env.example template to confirm which lines were added or removed before deploying.',
    faqs: [
      { q: 'Are my compared documents sent over the internet?', a: 'No. The diff algorithm runs purely in local JavaScript inside your browser.' },
      { q: 'Why does the diff show both + and − markers alongside color?', a: 'Using explicit text markers ensures differences are readable for color-blind users and screen readers, not signaled by color alone.' },
    ],
  },
  {
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    category: 'Text Tools',
    categorySlug: 'text',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Generate placeholder paragraphs, sentences, or exact word counts for layouts.',
    seoTitle: 'Lorem Ipsum Generator — Paragraphs, Sentences & Words | FreeToolsHub',
    seoDesc: 'Generate clean Lorem Ipsum placeholder text by paragraphs, sentences, or exact word count for wireframes, UI layouts, and print mockups.',
    intro: 'Produce clean placeholder paragraphs, sentences, or exact word counts to stress-test line lengths, typography scales, and card heights during design and development.',
    guideSlug: 'how-to-count-words-online',
    related: ['word-counter', 'case-converter', 'html-minifier'],
    workspaceHtml: `
      <div id="li-alert" class="alert" role="alert" hidden></div>
      <div class="tool-form-grid">
        <div class="field">
          <label for="li-unit">Generate By</label>
          <select id="li-unit" class="select">
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </div>
        <div class="field">
          <label for="li-count">Quantity (1–200)</label>
          <input id="li-count" class="input tabular-nums" type="number" min="1" max="200" value="3">
        </div>
      </div>
      <div class="field">
        <label><input id="li-classic" type="checkbox" checked> Start with classic "Lorem ipsum dolor sit amet..."</label>
      </div>
      <div class="toolbar">
        <button id="li-generate" type="button" class="btn btn-primary">Generate Text</button>
        <button id="li-copy" type="button" class="btn btn-secondary">Copy Text</button>
      </div>
      <div class="field">
        <label for="li-output">Generated Placeholder Text</label>
        <textarea id="li-output" class="textarea" rows="8" readonly></textarea>
      </div>
    `,
    instructions: [
      'Select whether you want Paragraphs, Sentences, or an exact count of Words.',
      'Enter any quantity between 1 and 200 and choose whether to start with the classic opening sentence.',
      'Click Generate Text, then click Copy Text to place the output on your clipboard.',
    ],
    example: 'Select Words and enter 18 to test how a two-line card description wraps across desktop and mobile grids.',
    faqs: [
      { q: 'When should I use Lorem Ipsum versus real copy?', a: 'Placeholder text is useful during early wireframing to check spacing and line height, while real domain copy should replace it before launch so layouts match actual content lengths.' },
      { q: 'Can I generate an exact number of words?', a: 'Yes. Switch "Generate By" to Words and type the exact count you need.' },
    ],
  },
  {
    slug: 'text-reverser',
    name: 'Text Reverser',
    category: 'Text Tools',
    categorySlug: 'text',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Reverse text by characters, word order, or line order in one click.',
    seoTitle: 'Text Reverser Online — Flip Characters, Words & Lines | FreeToolsHub',
    seoDesc: 'Reverse text character-by-character, flip word order within lines, or reverse entire list line order instantaneously in your browser.',
    intro: 'Flip text character by character, reverse word order inside each sentence, or invert the order of multi-line lists without manually retyping rows.',
    guideSlug: 'how-to-count-words-online',
    related: ['case-converter', 'word-counter', 'text-diff-checker'],
    workspaceHtml: `
      <div id="tr-alert" class="alert" role="alert" hidden></div>
      <div class="tool-grid-2">
        <div class="field">
          <label for="tr-input">Input Text</label>
          <textarea id="tr-input" class="textarea" rows="7" placeholder="Enter text or multi-line list..."></textarea>
        </div>
        <div class="field">
          <label for="tr-output">Reversed Output</label>
          <textarea id="tr-output" class="textarea" rows="7" readonly placeholder="Reversed result appears here..."></textarea>
        </div>
      </div>
      <div class="toolbar">
        <button type="button" class="btn btn-primary" data-reverse-mode="chars">Reverse Characters</button>
        <button type="button" class="btn btn-secondary" data-reverse-mode="words">Reverse Words</button>
        <button type="button" class="btn btn-secondary" data-reverse-mode="lines">Reverse Line Order</button>
        <button id="tr-copy" type="button" class="btn btn-subtle">Copy Output</button>
        <button id="tr-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
    `,
    instructions: [
      'Type or paste text into the Input Text area.',
      'Choose Reverse Characters (mirrors every symbol), Reverse Words (flips word order per line), or Reverse Line Order (inverts chronological lists).',
      'Click Copy Output to copy the result.',
    ],
    example: 'Paste a 5-line chronological changelog ("v1.0" through "v1.4") and click Reverse Line Order to display the newest entry ("v1.4") at the top.',
    faqs: [
      { q: 'Does character reversal handle Unicode emojis and accented letters safely?', a: 'Yes. It splits strings using Array.from() so multi-byte Unicode code points are not corrupted into broken surrogate pairs.' },
      { q: 'What is the most common use for Reverse Line Order?', a: 'Inverting log snippets, date-ordered lists, or CSV rows so newest entries appear first.' },
    ],
  },

  /* ======================= CATEGORY D: DEVELOPER TOOLS ======================= */
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    category: 'Developer Tools',
    categorySlug: 'developer',
    popular: true,
    needsPdfLib: false,
    shortDesc: 'Validate, pretty-print, and minify JSON safely with clear syntax error messages.',
    seoTitle: 'JSON Formatter & Validator Online — Pretty Print & Minify | FreeToolsHub',
    seoDesc: 'Format, validate, and minify JSON data safely in your browser using native JSON.parse. Inspect syntax errors immediately and copy clean output.',
    intro: 'Validate raw API responses, pretty-print nested JSON objects with 2- or 4-space indentation, or minify payloads into a single compact line—all safely with native JSON.parse (never eval).',
    guideSlug: 'how-to-format-json-online',
    related: ['base64-encoder-decoder', 'url-encoder-decoder', 'html-minifier'],
    workspaceHtml: `
      <div id="jf-alert" class="alert" role="alert" hidden></div>
      <div class="tool-grid-2">
        <div class="field">
          <label for="jf-input">JSON Input</label>
          <textarea id="jf-input" class="textarea textarea-code" rows="10" placeholder='{"name":"FreeToolsHub","tools":25}'></textarea>
        </div>
        <div class="field">
          <label for="jf-output">Formatted / Minified Output</label>
          <textarea id="jf-output" class="textarea textarea-code" rows="10" readonly placeholder="Validated JSON output appears here..."></textarea>
        </div>
      </div>
      <div class="toolbar">
        <label for="jf-indent" class="sr-only">Indentation size</label>
        <select id="jf-indent" class="select" style="width:auto;min-width:130px;">
          <option value="2">2 spaces</option>
          <option value="4">4 spaces</option>
        </select>
        <button id="jf-format" type="button" class="btn btn-primary">Format / Pretty Print</button>
        <button id="jf-minify" type="button" class="btn btn-secondary">Minify</button>
        <button id="jf-validate" type="button" class="btn btn-subtle">Validate</button>
        <button id="jf-sample" type="button" class="btn btn-subtle">Load Sample</button>
        <button id="jf-copy" type="button" class="btn btn-subtle">Copy Output</button>
        <button id="jf-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
    `,
    instructions: [
      'Paste raw or minified JSON into the JSON Input editor (or click Load Sample).',
      'Select 2-space or 4-space indentation and click Format / Pretty Print, or click Minify to strip unnecessary whitespace.',
      'If there is a missing comma, trailing comma, or single-quoted key, the error banner reports the exact JSON.parse message.',
    ],
    example: 'Paste a minified webhook payload such as {"event":"invoice.paid","amount":1800,"currency":"INR"} and click Format to inspect every key cleanly indented.',
    faqs: [
      { q: 'Does this JSON formatter use eval()?', a: 'Never. All validation uses standard JSON.parse(), so untrusted payloads cannot execute arbitrary JavaScript.' },
      { q: 'Why does valid JavaScript object syntax fail JSON validation?', a: 'Strict RFC 8259 JSON requires double quotes around all property names and string values and forbids trailing commas or comments.' },
    ],
  },
  {
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder / Decoder',
    category: 'Developer Tools',
    categorySlug: 'developer',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Encode UTF-8 text into Base64 or decode and validate Base64 strings.',
    seoTitle: 'Base64 Encoder & Decoder Online — UTF-8 Safe | FreeToolsHub',
    seoDesc: 'Encode UTF-8 text to Base64 or decode Base64 strings with strict input validation directly in your browser. Fast, private, and free.',
    intro: 'Encode plain UTF-8 strings (including Unicode characters) into Base64 or decode and validate existing Base64 payloads for HTTP headers, data URIs, and API debugging.',
    guideSlug: 'how-to-format-json-online',
    related: ['url-encoder-decoder', 'json-formatter', 'html-minifier'],
    workspaceHtml: `
      <div id="b64-alert" class="alert" role="alert" hidden></div>
      <div class="tool-grid-2">
        <div class="field">
          <label for="b64-input">Input</label>
          <textarea id="b64-input" class="textarea textarea-code" rows="8" placeholder="Enter plain text to encode, or a Base64 string to decode..."></textarea>
        </div>
        <div class="field">
          <label for="b64-output">Output</label>
          <textarea id="b64-output" class="textarea textarea-code" rows="8" readonly placeholder="Encoded or decoded result appears here..."></textarea>
        </div>
      </div>
      <div class="toolbar">
        <button id="b64-encode" type="button" class="btn btn-primary">Encode to Base64</button>
        <button id="b64-decode" type="button" class="btn btn-secondary">Decode Base64</button>
        <button id="b64-swap" type="button" class="btn btn-subtle">Swap</button>
        <button id="b64-copy" type="button" class="btn btn-subtle">Copy Output</button>
        <button id="b64-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
    `,
    instructions: [
      'Paste plain text or a Base64-encoded string into the Input box.',
      'Click Encode to Base64 or Decode Base64. Use Swap to move the output back into the input for quick round-trip verification.',
      'Malformed Base64 strings (invalid characters or broken padding) trigger an explicit validation message.',
    ],
    example: 'Encoding "FreeToolsHub:100%" produces "RnJlZVRvb2xzSHViOjEwMCU=". Decoding it returns the exact original string.',
    faqs: [
      { q: 'Is Base64 a form of encryption?', a: 'No. Base64 is strictly a reversible text-encoding scheme for representing binary or UTF-8 bytes in ASCII. Never use it alone to hide secrets.' },
      { q: 'Does this support non-ASCII characters like Hindi, Japanese, or emojis?', a: 'Yes. Input is encoded using TextEncoder (UTF-8 bytes) before Base64 conversion, avoiding the Latin-1 limitation of plain btoa().' },
    ],
  },
  {
    slug: 'html-minifier',
    name: 'HTML Minifier',
    category: 'Developer Tools',
    categorySlug: 'developer',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Compress HTML markup safely while preserving scripts, styles, and preformatted blocks.',
    seoTitle: 'HTML Minifier Online — Optimize HTML Size Safely | FreeToolsHub',
    seoDesc: 'Minify HTML code in your browser by stripping comments and redundant whitespace while preserving pre, code, script, and style blocks. Shows exact byte savings.',
    intro: 'Reduce HTML payload size for faster page delivery by stripping comments and collapsing redundant inter-tag whitespace while safeguarding `<pre>`, `<code>`, `<textarea>`, `<script>`, and `<style>` blocks.',
    guideSlug: 'how-to-format-json-online',
    related: ['json-formatter', 'url-encoder-decoder', 'text-diff-checker'],
    workspaceHtml: `
      <div id="hm-alert" class="alert" role="alert" hidden></div>
      <div class="tool-grid-2">
        <div class="field">
          <label for="hm-input">Original HTML</label>
          <textarea id="hm-input" class="textarea textarea-code" rows="9" placeholder="Paste HTML markup here..."></textarea>
        </div>
        <div class="field">
          <label for="hm-output">Minified HTML</label>
          <textarea id="hm-output" class="textarea textarea-code" rows="9" readonly placeholder="Minified HTML appears here..."></textarea>
        </div>
      </div>
      <div class="toolbar">
        <button id="hm-run" type="button" class="btn btn-primary">Minify HTML</button>
        <button id="hm-sample" type="button" class="btn btn-subtle">Load Sample</button>
        <button id="hm-copy" type="button" class="btn btn-secondary">Copy Output</button>
        <button id="hm-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
      <div id="hm-stats" class="metrics-row" hidden>
        <div class="metric-box"><span class="metric-label">Original Size</span><span id="hm-orig-size" class="metric-value">—</span></div>
        <div class="metric-box"><span class="metric-label">Minified Size</span><span id="hm-min-size" class="metric-value metric-value-accent">—</span></div>
        <div class="metric-box"><span class="metric-label">Savings</span><span id="hm-saved" class="metric-value">—</span></div>
      </div>
    `,
    instructions: [
      'Paste your HTML snippet or full page source into Original HTML.',
      'Click Minify HTML to remove standard HTML comments and redundant whitespace between tags.',
      'Review the byte savings and click Copy Output to grab the compact markup.',
    ],
    example: 'Minifying an indented 4 KB HTML email template removes comments and indentation spaces while leaving inline `<style>` rules and `<pre>` code blocks untouched.',
    faqs: [
      { q: 'Will minifying break code snippets inside <pre> or <code> tags?', a: 'No. Content inside pre, code, textarea, script, and style tags is temporarily tokenized and restored verbatim after whitespace cleanup.' },
      { q: 'Does minifying change how the page renders?', a: 'Visual layout remains functionally equivalent in modern browsers while reducing transfer size.' },
    ],
  },
  {
    slug: 'url-encoder-decoder',
    name: 'URL Encoder / Decoder',
    category: 'Developer Tools',
    categorySlug: 'developer',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Percent-encode query parameters and decode URLs with malformed input checks.',
    seoTitle: 'URL Encoder & Decoder Online — Safe URI Percent Encoding | FreeToolsHub',
    seoDesc: 'Encode query string values with encodeURIComponent or full URLs with encodeURI, and decode percent-encoded links safely with graceful error handling.',
    intro: 'Safely percent-encode query parameter values or decode messy tracking URLs into human-readable text, with clear error handling for malformed percent sequences.',
    guideSlug: 'how-to-format-json-online',
    related: ['base64-encoder-decoder', 'json-formatter', 'html-minifier'],
    workspaceHtml: `
      <div id="url-alert" class="alert" role="alert" hidden></div>
      <div class="field">
        <label for="url-mode">Encoding Mode</label>
        <select id="url-mode" class="select" style="max-width:380px;">
          <option value="component">Query Component (encodeURIComponent — encodes :, /, ?, &amp;, =)</option>
          <option value="full">Full URL (encodeURI — keeps protocol and path separators)</option>
        </select>
      </div>
      <div class="tool-grid-2">
        <div class="field">
          <label for="url-input">Input String</label>
          <textarea id="url-input" class="textarea textarea-code" rows="7" placeholder="Enter text or a URL to encode/decode..."></textarea>
        </div>
        <div class="field">
          <label for="url-output">Result</label>
          <textarea id="url-output" class="textarea textarea-code" rows="7" readonly placeholder="Encoded or decoded URL appears here..."></textarea>
        </div>
      </div>
      <div class="toolbar">
        <button id="url-encode" type="button" class="btn btn-primary">Encode</button>
        <button id="url-decode" type="button" class="btn btn-secondary">Decode</button>
        <button id="url-copy" type="button" class="btn btn-subtle">Copy Output</button>
        <button id="url-clear" type="button" class="btn btn-subtle">Clear</button>
      </div>
    `,
    instructions: [
      'Choose Query Component mode when encoding parameter values (like search terms or redirect URLs), or Full URL mode to preserve https:// and slashes.',
      'Paste your string into Input String and click Encode or Decode.',
      'Click Copy Output to copy the clean result.',
    ],
    example: 'Encoding "GST 18% & CGST" in Query Component mode returns "GST%2018%25%20%26%20CGST", preventing the & symbol from splitting a query string prematurely.',
    faqs: [
      { q: 'When should I use encodeURIComponent instead of encodeURI?', a: 'Use encodeURIComponent for individual parameter values so characters like & and = are escaped. Use encodeURI only when encoding an entire URL whose protocol and path slashes should remain intact.' },
      { q: 'What happens if I decode a broken string like "%E0%A4%A"?', a: 'The decoder catches the URIError and shows a clear message explaining that an incomplete percent sequence was found.' },
    ],
  },
  {
    slug: 'color-picker',
    name: 'Color Picker',
    category: 'Developer Tools',
    categorySlug: 'developer',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Inspect colors and copy HEX, RGB, HSL codes along with WCAG contrast ratios.',
    seoTitle: 'Color Picker Online — HEX, RGB, HSL & WCAG Contrast | FreeToolsHub',
    seoDesc: 'Pick colors visually or by RGB sliders, convert instantly between HEX, RGB, and HSL formats, copy CSS codes, and check WCAG AA contrast ratios.',
    intro: 'Select or fine-tune any color using the visual picker, HEX input, or RGB sliders. Copy ready-to-use HEX, RGB, and HSL CSS values and inspect live WCAG contrast ratios against light and dark surfaces.',
    guideSlug: 'how-to-format-json-online',
    related: ['html-minifier', 'json-formatter', 'png-to-jpg'],
    workspaceHtml: `
      <div id="cp-alert" class="alert" role="alert" hidden></div>
      <div id="cp-swatch" class="color-swatch-large" aria-label="Selected color preview"></div>
      <div class="tool-grid-2">
        <div>
          <div class="tool-form-grid">
            <div class="field">
              <label for="cp-native">Visual Picker</label>
              <input id="cp-native" class="input" type="color" value="#6C4CF1" style="height:44px;padding:4px;">
            </div>
            <div class="field">
              <label for="cp-hex-input">HEX Code</label>
              <input id="cp-hex-input" class="input mono" type="text" value="#6C4CF1" maxlength="7">
            </div>
          </div>
          <div class="field">
            <label for="cp-r">Red (R): <strong id="cp-r-val" class="tabular-nums">108</strong></label>
            <input id="cp-r" class="range-input" type="range" min="0" max="255" value="108">
          </div>
          <div class="field">
            <label for="cp-g">Green (G): <strong id="cp-g-val" class="tabular-nums">76</strong></label>
            <input id="cp-g" class="range-input" type="range" min="0" max="255" value="76">
          </div>
          <div class="field">
            <label for="cp-b">Blue (B): <strong id="cp-b-val" class="tabular-nums">241</strong></label>
            <input id="cp-b" class="range-input" type="range" min="0" max="255" value="241">
          </div>
        </div>
        <div>
          <ul class="file-list" style="margin-top:0;">
            <li class="file-list-item">
              <div class="file-item-meta"><span class="metric-label">HEX</span><span id="cp-out-hex" class="mono">#6C4CF1</span></div>
              <button type="button" class="btn btn-subtle btn-sm" data-copy-target="cp-out-hex">Copy</button>
            </li>
            <li class="file-list-item">
              <div class="file-item-meta"><span class="metric-label">RGB</span><span id="cp-out-rgb" class="mono">rgb(108, 76, 241)</span></div>
              <button type="button" class="btn btn-subtle btn-sm" data-copy-target="cp-out-rgb">Copy</button>
            </li>
            <li class="file-list-item">
              <div class="file-item-meta"><span class="metric-label">HSL</span><span id="cp-out-hsl" class="mono">hsl(252, 85%, 62%)</span></div>
              <button type="button" class="btn btn-subtle btn-sm" data-copy-target="cp-out-hsl">Copy</button>
            </li>
          </ul>
          <div class="metrics-row">
            <div class="metric-box"><span class="metric-label">Contrast vs White (#FFFFFF)</span><span id="cp-contrast-white" class="metric-value" style="font-size:1.05rem;">—</span></div>
            <div class="metric-box"><span class="metric-label">Contrast vs Dark (#191827)</span><span id="cp-contrast-dark" class="metric-value" style="font-size:1.05rem;">—</span></div>
          </div>
        </div>
      </div>
    `,
    instructions: [
      'Click the Visual Picker, type a 3- or 6-digit HEX code, or drag the Red, Green, and Blue sliders.',
      'All three formats (HEX, RGB, HSL) update synchronously along with the live color preview.',
      'Click Copy beside any format, and check the WCAG contrast ratio before using the color for body text.',
    ],
    example: 'Inspecting #6C4CF1 shows rgb(108, 76, 241) and hsl(252, 85%, 62%) with a 5.21:1 contrast ratio against white (#FFFFFF), passing WCAG AA for normal button text.',
    faqs: [
      { q: 'What WCAG contrast ratio is required for normal text?', a: 'WCAG 2.1 Level AA requires at least 4.5:1 contrast for normal body text and 3.0:1 for large text (18pt or 14pt bold).' },
      { q: 'Are 3-digit shorthand HEX codes like #F0A supported?', a: 'Yes. Typing #F0A expands automatically to #FF00AA and updates RGB and HSL values.' },
    ],
  },

  /* ======================= CATEGORY E: CALCULATORS ======================= */
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    category: 'Calculators',
    categorySlug: 'calculators',
    popular: true,
    needsPdfLib: false,
    shortDesc: 'Compute X% of a number, percentage increase, decrease, and percentage difference.',
    seoTitle: 'Percentage Calculator Online — Increase, Decrease & Diff | FreeToolsHub',
    seoDesc: 'Calculate X% of any number, percentage increase, percentage decrease, and percentage difference between two values with accurate instant formulas.',
    intro: 'Solve the four most common percentage problems in one place: find X% of a number, apply a percentage increase or decrease, or measure the percentage difference between two figures.',
    guideSlug: 'how-to-calculate-percentage',
    related: ['discount-calculator', 'gst-calculator', 'emi-calculator'],
    workspaceHtml: `
      <div id="pct-alert" class="alert" role="alert" hidden></div>
      <div class="tool-grid-2">
        <form id="pct-form-1" class="sidebar-box" style="margin-bottom:0;">
          <h3>1. What is X% of Y?</h3>
          <div class="tool-form-grid">
            <div class="field"><label for="pct1-x">Percentage (%)</label><input id="pct1-x" class="input tabular-nums" type="number" step="any" value="15" required></div>
            <div class="field"><label for="pct1-y">Of Number</label><input id="pct1-y" class="input tabular-nums" type="number" step="any" value="2400" required></div>
          </div>
          <div class="toolbar"><button type="submit" class="btn btn-primary btn-sm">Calculate</button><strong id="pct1-out" class="mono">360</strong></div>
        </form>

        <form id="pct-form-2" class="sidebar-box" style="margin-bottom:0;">
          <h3>2. Percentage Increase</h3>
          <div class="tool-form-grid">
            <div class="field"><label for="pct2-base">Base Value</label><input id="pct2-base" class="input tabular-nums" type="number" step="any" value="1000" required></div>
            <div class="field"><label for="pct2-rate">Increase By (%)</label><input id="pct2-rate" class="input tabular-nums" type="number" step="any" value="12" required></div>
          </div>
          <div class="toolbar"><button type="submit" class="btn btn-primary btn-sm">Calculate</button><strong id="pct2-out" class="mono">1,120 (+120)</strong></div>
        </form>

        <form id="pct-form-3" class="sidebar-box" style="margin-bottom:0;">
          <h3>3. Percentage Decrease</h3>
          <div class="tool-form-grid">
            <div class="field"><label for="pct3-base">Base Value</label><input id="pct3-base" class="input tabular-nums" type="number" step="any" value="1000" required></div>
            <div class="field"><label for="pct3-rate">Decrease By (%)</label><input id="pct3-rate" class="input tabular-nums" type="number" step="any" value="20" required></div>
          </div>
          <div class="toolbar"><button type="submit" class="btn btn-primary btn-sm">Calculate</button><strong id="pct3-out" class="mono">800 (−200)</strong></div>
        </form>

        <form id="pct-form-4" class="sidebar-box" style="margin-bottom:0;">
          <h3>4. Percentage Difference</h3>
          <div class="tool-form-grid">
            <div class="field"><label for="pct4-a">Value A</label><input id="pct4-a" class="input tabular-nums" type="number" step="any" value="80" required></div>
            <div class="field"><label for="pct4-b">Value B</label><input id="pct4-b" class="input tabular-nums" type="number" step="any" value="100" required></div>
          </div>
          <div class="toolbar"><button type="submit" class="btn btn-primary btn-sm">Calculate</button><strong id="pct4-out" class="mono">22.22% (diff: 20)</strong></div>
        </form>
      </div>
    `,
    instructions: [
      'Locate the card matching your calculation: X% of a number, Percentage Increase, Percentage Decrease, or Percentage Difference.',
      'Type any integer or decimal values into both inputs.',
      'Click Calculate (or press Enter) to see the exact result and numeric delta.',
    ],
    example: 'To calculate a 12% salary raise on 50,000, use Percentage Increase: Base Value = 50000, Increase By = 12% → Result is 56,000 (+6,000).',
    faqs: [
      { q: 'How is Percentage Difference calculated between two numbers?', a: 'Percentage difference divides the absolute difference |A − B| by the average of the two magnitudes (|A| + |B|) / 2, multiplied by 100.' },
      { q: 'Can I enter decimal percentages like 7.5%?', a: 'Yes. All four calculators support decimal numbers and negative values.' },
    ],
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    category: 'Calculators',
    categorySlug: 'calculators',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Calculate exact age in years, months, and days with next-birthday countdown.',
    seoTitle: 'Age Calculator Online — Exact Years, Months & Days | FreeToolsHub',
    seoDesc: 'Find your exact chronological age in years, months, days, and total weeks from any date of birth, with leap-year handling and future-date validation.',
    intro: 'Compute exact chronological age in calendar years, months, and days from a date of birth to today—or to any custom target date for exam eligibility and HR forms.',
    guideSlug: 'how-to-calculate-percentage',
    related: ['percentage-calculator', 'discount-calculator', 'emi-calculator'],
    workspaceHtml: `
      <div id="age-alert" class="alert" role="alert" hidden></div>
      <form id="age-form">
        <div class="tool-form-grid">
          <div class="field">
            <label for="age-dob">Date of Birth</label>
            <input id="age-dob" class="input" type="date" value="1998-06-15" required>
          </div>
          <div class="field">
            <label for="age-asof">Calculate Age On Date</label>
            <input id="age-asof" class="input" type="date" required>
          </div>
        </div>
        <div class="toolbar">
          <button type="submit" class="btn btn-primary">Calculate Age</button>
        </div>
      </form>
      <div id="age-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Years</span><span id="age-years" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">Months</span><span id="age-months" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Days</span><span id="age-days" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Total Days</span><span id="age-total-days" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Total Weeks</span><span id="age-total-weeks" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Next Birthday In</span><span id="age-next-bday" class="metric-value">—</span></div>
        </div>
      </div>
    `,
    instructions: [
      'Select your Date of Birth.',
      'Leave "Calculate Age On Date" set to today, or pick a specific past or future cut-off date.',
      'Click Calculate Age to see exact years, months, days, total days lived, and days remaining until your next birthday.',
    ],
    example: 'Checking government exam age cut-offs: enter your date of birth and set "Calculate Age On Date" to the official eligibility cut-off date to verify exact years, months, and days.',
    faqs: [
      { q: 'Does the age calculator account for leap years and varying month lengths?', a: 'Yes. Calendar month borrowing uses the exact day count of the preceding month in UTC, properly handling 28-, 29-, 30-, and 31-day months.' },
      { q: 'What happens if I enter a date of birth after the target date?', a: 'The calculator validates future dates and displays a clear error instead of returning a negative age.' },
    ],
  },
  {
    slug: 'gst-calculator',
    name: 'GST Calculator',
    category: 'Calculators',
    categorySlug: 'calculators',
    popular: true,
    needsPdfLib: false,
    shortDesc: 'Calculate inclusive and exclusive GST with CGST and SGST breakdown for India.',
    seoTitle: 'GST Calculator India — Inclusive, Exclusive, CGST & SGST | FreeToolsHub',
    seoDesc: 'Calculate Indian Goods and Services Tax (GST) for 5%, 12%, 18%, 28%, or custom rates. Switch between GST-exclusive and GST-inclusive modes with CGST/SGST split.',
    intro: 'Compute Goods and Services Tax (GST) accurately for invoices and quotes. Toggle between Exclusive (add GST on top) and Inclusive (extract GST from final price), with automatic 50/50 CGST and SGST breakdown for intra-state Indian transactions.',
    guideSlug: 'how-to-calculate-gst-in-india',
    related: ['percentage-calculator', 'discount-calculator', 'emi-calculator'],
    workspaceHtml: `
      <div id="gst-alert" class="alert" role="alert" hidden></div>
      <form id="gst-form">
        <div class="tool-form-grid">
          <div class="field">
            <label for="gst-amount">Amount (₹)</label>
            <input id="gst-amount" class="input tabular-nums" type="number" step="any" min="0" value="10000" required>
          </div>
          <div class="field">
            <label for="gst-mode">Calculation Type</label>
            <select id="gst-mode" class="select">
              <option value="exclusive">GST Exclusive (Add GST to amount)</option>
              <option value="inclusive">GST Inclusive (Extract GST from total)</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="gst-rate">GST Rate (%)</label>
          <input id="gst-rate" class="input tabular-nums" type="number" step="any" min="0" max="100" value="18" style="max-width:220px;" required>
          <div class="toolbar" style="margin-block:8px 0;">
            <button type="button" class="btn btn-subtle btn-sm" data-gst-preset="5">5%</button>
            <button type="button" class="btn btn-subtle btn-sm" data-gst-preset="12">12%</button>
            <button type="button" class="btn btn-subtle btn-sm" data-gst-preset="18">18%</button>
            <button type="button" class="btn btn-subtle btn-sm" data-gst-preset="28">28%</button>
          </div>
        </div>
        <div class="toolbar">
          <button type="submit" class="btn btn-primary">Calculate GST</button>
        </div>
      </form>
      <div id="gst-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Net Taxable Amount</span><span id="gst-net" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Total GST</span><span id="gst-tax" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">CGST (Intra-state)</span><span id="gst-cgst" class="metric-value" style="font-size:1.1rem;">—</span></div>
          <div class="metric-box"><span class="metric-label">SGST (Intra-state)</span><span id="gst-sgst" class="metric-value" style="font-size:1.1rem;">—</span></div>
          <div class="metric-box"><span class="metric-label">Final Invoice Total</span><span id="gst-total" class="metric-value metric-value-accent">—</span></div>
        </div>
      </div>
    `,
    instructions: [
      'Enter the taxable base amount (for GST Exclusive) or the final bill total (for GST Inclusive).',
      'Click a standard Indian GST slab (5%, 12%, 18%, 28%) or type any custom percentage.',
      'Click Calculate GST to inspect the Net Amount, Total GST, equal CGST + SGST split, and Final Total.',
    ],
    example: 'For a ₹10,000 service billed at 18% GST Exclusive: Total GST is ₹1,800 (CGST ₹900 + SGST ₹900) and the invoice total is ₹11,800. In Inclusive mode on ₹11,800 at 18%, Net Amount extracts cleanly back to ₹10,000.',
    faqs: [
      { q: 'How do CGST and SGST differ from IGST?', a: 'For intra-state supplies within India, GST is split equally into Central GST (CGST) and State GST (SGST). For inter-state supplies, the entire Total GST amount is charged as Integrated GST (IGST).' },
      { q: 'What formula extracts GST from an inclusive price?', a: 'Net Amount = Total ÷ (1 + GST Rate / 100), and GST Amount = Total − Net Amount.' },
    ],
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    category: 'Calculators',
    categorySlug: 'calculators',
    popular: false,
    needsPdfLib: false,
    shortDesc: 'Find final sale price and total savings from original price and discount rate.',
    seoTitle: 'Discount Calculator Online — Sale Price & Savings | FreeToolsHub',
    seoDesc: 'Calculate the final discounted price and exact amount saved from any original price and discount percentage in seconds.',
    intro: 'Quickly verify store markdowns, coupon codes, and seasonal promotions by computing the exact amount saved and final payable price.',
    guideSlug: 'how-to-calculate-percentage',
    related: ['percentage-calculator', 'gst-calculator', 'emi-calculator'],
    workspaceHtml: `
      <div id="disc-alert" class="alert" role="alert" hidden></div>
      <form id="disc-form">
        <div class="tool-form-grid">
          <div class="field">
            <label for="disc-price">Original Price</label>
            <input id="disc-price" class="input tabular-nums" type="number" step="any" min="0" value="2500" required>
          </div>
          <div class="field">
            <label for="disc-pct">Discount Percentage (%)</label>
            <input id="disc-pct" class="input tabular-nums" type="number" step="any" min="0" max="100" value="25" required>
          </div>
        </div>
        <div class="toolbar">
          <button type="submit" class="btn btn-primary">Calculate Discount</button>
        </div>
      </form>
      <div id="disc-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Final Price</span><span id="disc-final" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">Amount Saved</span><span id="disc-saved" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">You Pay</span><span id="disc-pay-pct" class="metric-value">—</span></div>
        </div>
      </div>
    `,
    instructions: [
      'Enter the item’s Original Price before markdown.',
      'Enter the Discount Percentage between 0% and 100%.',
      'Click Calculate Discount to see the Final Price and exact savings.',
    ],
    example: 'An item listed at 2,500 with a 25% discount saves 625, bringing the final price to 1,875 (75% of original price).',
    faqs: [
      { q: 'Are two stacked 20% discounts equal to 40% off?', a: 'No. Applying 20% off followed by another 20% off the reduced price equals 36% total savings (0.8 × 0.8 = 0.64).' },
      { q: 'Does this calculator work with any currency?', a: 'Yes. The arithmetic is currency-neutral, so it works identically for INR, USD, EUR, or GBP.' },
    ],
  },
  {
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    category: 'Calculators',
    categorySlug: 'calculators',
    popular: true,
    needsPdfLib: false,
    shortDesc: 'Calculate monthly loan EMI, total interest, total repayment, and yearly amortization.',
    seoTitle: 'Loan EMI Calculator Online — Monthly EMI & Amortization | FreeToolsHub',
    seoDesc: 'Calculate exact monthly Equated Monthly Installment (EMI), total interest payable, total loan repayment, and a year-by-year amortization summary.',
    intro: 'Plan home, auto, education, or personal loans by calculating your exact monthly EMI, total interest outlay, total repayment, and a complete year-by-year amortization schedule.',
    guideSlug: 'how-to-calculate-loan-emi',
    related: ['gst-calculator', 'percentage-calculator', 'discount-calculator'],
    workspaceHtml: `
      <div id="emi-alert" class="alert" role="alert" hidden></div>
      <form id="emi-form">
        <div class="tool-form-grid">
          <div class="field">
            <label for="emi-principal">Loan Amount (Principal)</label>
            <input id="emi-principal" class="input tabular-nums" type="number" step="any" min="1" value="1000000" required>
          </div>
          <div class="field">
            <label for="emi-rate">Annual Interest Rate (%)</label>
            <input id="emi-rate" class="input tabular-nums" type="number" step="any" min="0" max="100" value="8.5" required>
          </div>
          <div class="field">
            <label for="emi-tenure">Loan Tenure</label>
            <input id="emi-tenure" class="input tabular-nums" type="number" step="1" min="1" value="20" required>
          </div>
          <div class="field">
            <label for="emi-unit">Tenure Unit</label>
            <select id="emi-unit" class="select">
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
        </div>
        <div class="toolbar">
          <button type="submit" class="btn btn-primary">Calculate EMI</button>
        </div>
      </form>
      <div id="emi-results" hidden>
        <div class="metrics-row">
          <div class="metric-box"><span class="metric-label">Monthly EMI</span><span id="emi-monthly" class="metric-value metric-value-accent">—</span></div>
          <div class="metric-box"><span class="metric-label">Total Interest</span><span id="emi-interest" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Total Repayment</span><span id="emi-total" class="metric-value">—</span></div>
          <div class="metric-box"><span class="metric-label">Installments</span><span id="emi-months" class="metric-value">—</span></div>
        </div>
        <h3>Year-by-Year Amortization Summary</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>Principal Paid</th>
                <th>Interest Paid</th>
                <th>Total Paid</th>
                <th>Ending Balance</th>
              </tr>
            </thead>
            <tbody id="emi-schedule-body"></tbody>
          </table>
        </div>
      </div>
    `,
    instructions: [
      'Enter the total Loan Amount (principal borrowed).',
      'Enter the Annual Interest Rate (for example, 8.5 for 8.5% per annum) and Loan Tenure in Years or Months.',
      'Click Calculate EMI to view your fixed monthly payment, cumulative interest, and annual amortization schedule.',
    ],
    example: 'For a 10,00,000 loan at 8.5% annual interest over 20 years (240 months), the monthly EMI is 8,678.23, total interest is 10,82,775.76, and total repayment is 20,82,775.76.',
    faqs: [
      { q: 'What mathematical formula does the EMI calculator use?', a: 'It uses the standard reducing-balance formula: EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1], where P is principal, r is monthly interest rate (annual rate / 12 / 100), and n is total monthly installments.' },
      { q: 'Does it work for 0% no-cost EMI plans?', a: 'Yes. When annual interest rate is 0%, monthly EMI equals Principal divided by total months with zero interest.' },
    ],
  },
];
