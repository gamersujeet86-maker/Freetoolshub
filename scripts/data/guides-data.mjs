export const GUIDES = [
  {
    slug: 'how-to-compress-images-online',
    title: 'How to Compress Images Online Without Losing Visible Quality',
    category: 'Image Guides',
    readTime: '4 min read',
    seoTitle: 'How to Compress Images Online Without Losing Quality | FreeToolsHub',
    seoDesc: 'Learn how lossy vs lossless image compression works, which format to choose (WebP, JPEG, PNG), and how to shrink photos privately in your browser.',
    summary: 'Understand JPEG, PNG, and WebP tradeoffs and shrink large photos for faster websites and cleaner email attachments.',
    relatedTools: ['image-compressor', 'image-resizer', 'png-to-jpg'],
    bodyHtml: `
      <p>Large unoptimized images are the single most common reason web pages load slowly on mobile connections. Compressing photos before uploading them to a blog, online store, or application form cuts transfer size dramatically while keeping text and subject edges clear.</p>

      <h2>Choose the Right Format First</h2>
      <p>Before adjusting a quality slider, check whether the file format matches the image content:</p>
      <ul>
        <li><strong>JPEG (.jpg):</strong> Best for camera photographs and scenes with smooth gradients. Does not support transparency.</li>
        <li><strong>WebP (.webp):</strong> Modern web format supported by all current browsers. Usually 25%–35% smaller than equivalent JPEG or PNG files and supports transparency.</li>
        <li><strong>PNG (.png):</strong> Lossless format ideal for crisp UI icons, diagrams, and logos that require transparent backgrounds, though heavy for full-size photos.</li>
      </ul>

      <h2>Resize Before You Compress</h2>
      <p>A smartphone photo captured at 4000 × 3000 pixels contains 12 million pixels, yet a typical article column displays images around 800 to 1200 pixels wide. Downscaling dimensions first with our <a href="../tools/image-resizer.html">Image Resizer</a> often eliminates over 75% of raw pixel data before compression even starts.</p>

      <h2>Practical Example: Optimizing a 2.4 MB Blog Photo</h2>
      <ol>
        <li>Open the <a href="../tools/image-resizer.html">Image Resizer</a> and reduce the width from 4000 px to 1200 px with aspect ratio locked.</li>
        <li>Load the resized file into the <a href="../tools/image-compressor.html">Image Compressor</a>.</li>
        <li>Set Compression Quality to <strong>75%</strong> and choose <strong>WebP</strong> or <strong>JPEG</strong>.</li>
        <li>Inspect the side-by-side preview to confirm there is no noticeable banding or blur, then download the result—often under 180 KB.</li>
      </ol>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>Why Browser-Local Compression Matters</h2>
      <p>Many websites upload your personal scans and client photographs to remote servers for processing. Using a browser-based Canvas compressor keeps every file strictly inside your device’s memory—faster on slow connections and safer for private documents.</p>
    `,
  },
  {
    slug: 'how-to-convert-png-to-jpg',
    title: 'How to Convert PNG to JPG Cleanly (Including Transparent Backgrounds)',
    category: 'Image Guides',
    readTime: '3 min read',
    seoTitle: 'How to Convert PNG to JPG Without Black Backgrounds | FreeToolsHub',
    seoDesc: 'Step-by-step guide to converting PNG images to lightweight JPG files, handling alpha transparency cleanly with a solid background color.',
    summary: 'Learn when converting PNG to JPG saves megabytes and how to prevent transparent logos from turning black.',
    relatedTools: ['png-to-jpg', 'jpg-to-png', 'image-compressor'],
    bodyHtml: `
      <p>Screenshots on macOS, Windows, and mobile devices are frequently saved as PNG files. While PNG keeps every pixel lossless, a single desktop screenshot can easily exceed 3 MB—too large for email attachments, forms, or fast web pages.</p>

      <h2>Why Transparent PNGs Sometimes Turn Black in JPG</h2>
      <p>PNG supports an alpha channel (transparency), whereas JPEG only stores opaque RGB pixels. When an unconfigured converter drops the alpha channel directly, transparent pixels default to RGB(0, 0, 0)—pure black.</p>
      <p>To prevent dark boxes behind logos or product cutouts, paint a solid background color (usually white <code>#FFFFFF</code> or a surface tint matching your page) underneath the PNG before saving as JPG.</p>

      <h2>Step-by-Step Conversion</h2>
      <ol>
        <li>Open the <a href="../tools/png-to-jpg.html">PNG to JPG Converter</a>.</li>
        <li>Upload your PNG file.</li>
        <li>Pick a Background Fill Color that matches where the image will appear.</li>
        <li>Keep JPG Quality between <strong>85% and 92%</strong> for clean text legibility in screenshots, then download the converted file.</li>
      </ol>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>When to Keep PNG Instead</h2>
      <p>Keep PNG (or switch to lossless WebP) whenever you need a transparent background over colored layouts, or when editing icons and technical line art where JPEG compression halos around sharp edges would be distracting. Need the reverse workflow? Use our <a href="../tools/jpg-to-png.html">JPG to PNG Converter</a>.</p>
    `,
  },
  {
    slug: 'how-to-calculate-percentage',
    title: 'How to Calculate Percentage: Everyday Formulas and Worked Examples',
    category: 'Calculator Guides',
    readTime: '4 min read',
    seoTitle: 'How to Calculate Percentage — Formulas & Real Examples | FreeToolsHub',
    seoDesc: 'Master the four essential percentage formulas: finding X% of a number, percentage increase, percentage decrease, and percentage difference with worked examples.',
    summary: 'Clear formulas and step-by-step examples for discounts, salary raises, exam scores, and comparing two figures.',
    relatedTools: ['percentage-calculator', 'discount-calculator', 'gst-calculator'],
    bodyHtml: `
      <p>A percentage expresses a ratio as parts per hundred. Whether you are checking a retail markdown, calculating a salary raise, or comparing monthly website traffic, four simple formulas cover almost every real-world scenario.</p>

      <h2>1. Finding X% of a Number</h2>
      <p><strong>Formula:</strong> <code>Result = (X ÷ 100) × Base</code></p>
      <p><strong>Worked Example:</strong> What is 15% of 2,400? Multiply 0.15 × 2,400 = <strong>360</strong>.</p>

      <h2>2. Percentage Increase</h2>
      <p><strong>Formula:</strong> <code>New Value = Base + (Base × Rate ÷ 100)</code></p>
      <p><strong>Worked Example:</strong> A monthly subscription priced at 1,000 increases by 12%. The increase is 120, giving a new price of <strong>1,120</strong>.</p>

      <h2>3. Percentage Decrease</h2>
      <p><strong>Formula:</strong> <code>New Value = Base − (Base × Rate ÷ 100)</code></p>
      <p><strong>Worked Example:</strong> A laptop priced at 60,000 drops by 15%. You subtract 9,000, leaving a final price of <strong>51,000</strong>. For quick retail checks, try our <a href="../tools/discount-calculator.html">Discount Calculator</a>.</p>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>4. Percentage Difference Between Two Numbers</h2>
      <p>When neither number is the "starting" baseline—such as comparing prices at two stores—use percentage difference:</p>
      <p><strong>Formula:</strong> <code>% Difference = |A − B| ÷ ((|A| + |B|) ÷ 2) × 100</code></p>
      <p><strong>Worked Example:</strong> Comparing 80 and 100 gives |80 − 100| = 20 divided by the average (90), which equals <strong>22.22%</strong>.</p>

      <p>To check any of these automatically without manual rounding mistakes, open our <a href="../tools/percentage-calculator.html">Percentage Calculator</a>.</p>
    `,
  },
  {
    slug: 'how-to-calculate-gst-in-india',
    title: 'How to Calculate GST in India: Exclusive, Inclusive, CGST & SGST Explained',
    category: 'Calculator Guides',
    readTime: '5 min read',
    seoTitle: 'How to Calculate GST in India — CGST, SGST & Formulas | FreeToolsHub',
    seoDesc: 'Understand Indian GST slabs (5%, 12%, 18%, 28%), how to add or extract GST from invoice totals, and how CGST and SGST split intra-state tax.',
    summary: 'Practical invoicing guide covering GST exclusive and inclusive formulas with CGST/SGST splits for Indian businesses.',
    relatedTools: ['gst-calculator', 'percentage-calculator', 'discount-calculator'],
    bodyHtml: `
      <p>India’s Goods and Services Tax (GST) replaced multiple indirect taxes with a unified rate structure. Most goods and services fall under standard slabs of <strong>5%, 12%, 18%, or 28%</strong> (alongside exempt or special rates for specific items).</p>

      <h2>Adding GST (GST Exclusive Formula)</h2>
      <p>When your quote lists a pre-tax price and you need to add GST on top:</p>
      <ul>
        <li><code>GST Amount = Base Amount × (GST Rate ÷ 100)</code></li>
        <li><code>Final Total = Base Amount + GST Amount</code></li>
      </ul>
      <p><strong>Example:</strong> Consulting services of ₹10,000 at 18% GST → GST = ₹1,800 → Total Invoice = <strong>₹11,800</strong>.</p>

      <h2>Extracting GST (GST Inclusive Formula)</h2>
      <p>When a retail bill or MRP already includes GST and you need to find the underlying taxable value, do <em>not</em> simply subtract 18% of the total—that overstates the tax. Instead, divide by <code>1 + (Rate ÷ 100)</code>:</p>
      <ul>
        <li><code>Net Amount = Total Amount ÷ (1 + GST Rate ÷ 100)</code></li>
        <li><code>GST Amount = Total Amount − Net Amount</code></li>
      </ul>
      <p><strong>Example:</strong> For an inclusive bill of ₹11,800 at 18% GST → Net Amount = 11,800 ÷ 1.18 = <strong>₹10,000</strong>, and GST = <strong>₹1,800</strong>.</p>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>CGST, SGST, and IGST Breakdown</h2>
      <p>For <strong>intra-state</strong> transactions (buyer and seller in the same state), GST splits evenly: half goes to Central GST (<strong>CGST</strong>) and half to State GST (<strong>SGST</strong>). On an 18% invoice, 9% is CGST and 9% is SGST. For <strong>inter-state</strong> supplies, the combined 18% is billed as Integrated GST (<strong>IGST</strong>).</p>

      <p>Calculate both modes with instant CGST/SGST splits using our <a href="../tools/gst-calculator.html">GST Calculator</a>.</p>
    `,
  },
  {
    slug: 'how-to-format-json-online',
    title: 'How to Format and Validate JSON Online Safely',
    category: 'Developer Guides',
    readTime: '4 min read',
    seoTitle: 'How to Format & Validate JSON Online Safely | FreeToolsHub',
    seoDesc: 'Learn common JSON syntax errors, why pretty-printing speeds up API debugging, and how to validate JSON safely in your browser without exposing payloads.',
    summary: 'Spot missing quotes, trailing commas, and nested payload errors quickly using browser-local JSON validation.',
    relatedTools: ['json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder'],
    bodyHtml: `
      <p>JSON (JavaScript Object Notation) powers REST APIs, configuration files, and web application storage. In production, servers minify JSON onto a single unreadable line to save bandwidth—which makes manual debugging slow and error-prone.</p>

      <h2>Common JSON Syntax Mistakes</h2>
      <p>Strict JSON (RFC 8259) is narrower than JavaScript object literals. The most frequent validation errors include:</p>
      <ul>
        <li><strong>Single quotes instead of double quotes:</strong> Keys and strings must always use <code>"double quotes"</code>.</li>
        <li><strong>Trailing commas:</strong> Leaving a comma after the final item in an object or array breaks <code>JSON.parse()</code>.</li>
        <li><strong>Unquoted keys or inline comments:</strong> Standard JSON does not permit <code>// comments</code> or bare identifiers.</li>
      </ul>

      <h2>Pretty-Printing vs Minifying</h2>
      <p>Use <strong>2-space or 4-space pretty-printing</strong> when reading API responses, comparing schemas in our <a href="../tools/text-diff-checker.html">Text Diff Checker</a>, or documenting payloads. Switch to <strong>Minify</strong> when embedding compact JSON inside environment variables or network requests.</p>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>Keep Sensitive Payloads Local</h2>
      <p>Never paste production tokens, customer records, or private configuration files into third-party websites that transmit input to remote servers. Our <a href="../tools/json-formatter.html">JSON Formatter</a> parses your data strictly inside your browser with native <code>JSON.parse()</code>—never using <code>eval()</code> and never sending network requests.</p>
    `,
  },
  {
    slug: 'how-to-merge-pdf-files',
    title: 'How to Merge PDF Files Safely Without Uploading Private Documents',
    category: 'PDF Guides',
    readTime: '4 min read',
    seoTitle: 'How to Merge PDF Files Locally in Your Browser | FreeToolsHub',
    seoDesc: 'Combine multiple PDF documents into one ordered file directly on your device without uploading sensitive contracts, resumes, or invoices to remote servers.',
    summary: 'Combine multi-file PDF packets privately on your own computer or phone and fix page ordering before sharing.',
    relatedTools: ['pdf-merger', 'pdf-splitter', 'pdf-page-extractor', 'pdf-rotator'],
    bodyHtml: `
      <p>Whether you are assembling a job application (cover letter + resume + portfolio), submitting tax receipts, or packaging client deliverables, sending one neatly ordered PDF is far more reliable than attaching five separate files.</p>

      <h2>Step-by-Step Local PDF Merging</h2>
      <ol>
        <li>Open the <a href="../tools/pdf-merger.html">PDF Merger</a>.</li>
        <li>Select two or more PDF files from your device (or drag them directly into the upload area).</li>
        <li>Check the page count displayed beside each file and click <strong>Up</strong> or <strong>Down</strong> to verify the final document sequence.</li>
        <li>Click <strong>Merge PDFs</strong> and save the combined file.</li>
      </ol>

      <h2>Preparing Pages Before Merging</h2>
      <p>Before combining documents, clean up individual files if needed:</p>
      <ul>
        <li>Fix sideways scans using the <a href="../tools/pdf-rotator.html">PDF Rotator</a>.</li>
        <li>Pull out only relevant pages from a bulky report with the <a href="../tools/pdf-page-extractor.html">PDF Page Extractor</a>.</li>
        <li>Break a large archive into separate chapters using the <a href="../tools/pdf-splitter.html">PDF Splitter</a>.</li>
      </ul>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>Why Client-Side Processing Protects Your Privacy</h2>
      <p>FreeToolsHub uses the open-source <code>pdf-lib</code> library running directly inside your browser tab. Your bank statements, contracts, and identity documents stay on your device throughout the entire workflow.</p>
    `,
  },
  {
    slug: 'how-to-count-words-online',
    title: 'How to Count Words Online and Optimize Content Length',
    category: 'Writing Guides',
    readTime: '3 min read',
    seoTitle: 'How to Count Words Online — Characters & Reading Time | FreeToolsHub',
    seoDesc: 'Learn how word counts, character limits, and reading time estimates help writers, students, and marketers craft sharper essays, emails, and SEO snippets.',
    summary: 'Practical length targets for SEO titles, meta descriptions, resumes, and blog articles.',
    relatedTools: ['word-counter', 'case-converter', 'text-diff-checker'],
    bodyHtml: `
      <p>Knowing your exact word and character count is essential whenever you write under strict limits—from academic essays and grant proposals to search snippets and social media posts.</p>

      <h2>Useful Everyday Length Benchmarks</h2>
      <ul>
        <li><strong>SEO Title Tag:</strong> 30–60 characters to avoid truncation in search results.</li>
        <li><strong>Meta Description:</strong> 120–160 characters summarizing what the page delivers.</li>
        <li><strong>One-Page Resume:</strong> Typically 350–550 concise words.</li>
        <li><strong>Standard Blog Tutorial:</strong> 700–1,500 words (roughly 4 to 7 minutes of reading time).</li>
      </ul>

      <h2>Checking Reading Time and Sentence Pacing</h2>
      <p>Dividing total word count by total sentences reveals average sentence length. Aiming for 15–20 words per sentence keeps technical explanations easy to read on smartphones. Paste your draft into our <a href="../tools/word-counter.html">Word Counter</a> to measure words, characters (with and without spaces), sentences, paragraphs, and estimated reading time in real time.</p>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>Cleaning Up Drafts Quickly</h2>
      <p>Once your draft hits the right length, normalize inconsistent headings with the <a href="../tools/case-converter.html">Case Converter</a> or compare your revised copy against the original using the <a href="../tools/text-diff-checker.html">Text Diff Checker</a>.</p>
    `,
  },
  {
    slug: 'how-to-calculate-loan-emi',
    title: 'How to Calculate Loan EMI and Read an Amortization Schedule',
    category: 'Calculator Guides',
    readTime: '5 min read',
    seoTitle: 'How to Calculate Loan EMI — Formula & Amortization Guide | FreeToolsHub',
    seoDesc: 'Understand the standard loan EMI formula, see how interest rate and tenure affect total interest paid, and read a year-by-year amortization schedule.',
    summary: 'Break down the reducing-balance EMI formula and see how small tenure changes save lakhs in interest.',
    relatedTools: ['emi-calculator', 'percentage-calculator', 'gst-calculator'],
    bodyHtml: `
      <p>An Equated Monthly Installment (EMI) is the fixed payment you make each month toward a home, car, education, or personal loan. Every installment covers two parts: interest accrued on the remaining balance and repayment of the original principal.</p>

      <h2>The Standard Reducing-Balance EMI Formula</h2>
      <pre><code>EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1]</code></pre>
      <ul>
        <li><strong>P</strong> = Principal loan amount</li>
        <li><strong>r</strong> = Monthly interest rate (Annual Rate ÷ 12 ÷ 100)</li>
        <li><strong>n</strong> = Total number of monthly installments (Years × 12)</li>
      </ul>

      <h2>Worked Example: 10,00,000 Loan at 8.5% for 20 Years</h2>
      <p>Here <code>P = 1,000,000</code>, <code>r = 8.5 / 12 / 100 = 0.0070833</code>, and <code>n = 240</code> months:</p>
      <ul>
        <li><strong>Monthly EMI:</strong> 8,678.23</li>
        <li><strong>Total Repayment (240 months):</strong> 20,82,775.76</li>
        <li><strong>Total Interest Paid:</strong> 10,82,775.76</li>
      </ul>

      <div class="ad-slot" data-ad-slot="guide-mid" aria-hidden="true" hidden></div>

      <h2>How Tenure Affects Total Interest</h2>
      <p>Shortening the same 10,00,000 loan at 8.5% from 20 years to 15 years raises the monthly EMI to 9,847.40 (+1,169/month), yet cuts total interest paid from 10.83 lakh down to 7.73 lakh—saving over 3.10 lakh in interest.</p>
      <p>Model your exact loan amount, rate, and tenure—and inspect the annual principal vs. interest split—using our <a href="../tools/emi-calculator.html">EMI Calculator</a>.</p>
    `,
  },
];
