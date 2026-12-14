/* FreeToolsHub — Site-wide Tool Catalog, Live Search & Recently Used Tools */
(function () {
  'use strict';

  const TOOLS_CATALOG = [
    // Category A: Image Tools
    {
      slug: 'image-compressor',
      name: 'Image Compressor',
      category: 'Image Tools',
      categorySlug: 'image',
      popular: true,
      description: 'Reduce JPG, PNG, and WebP file sizes in your browser with side-by-side preview.',
      keywords: ['compress', 'optimize', 'shrink', 'jpg', 'jpeg', 'png', 'webp', 'photo', 'reduce size'],
    },
    {
      slug: 'image-resizer',
      name: 'Image Resizer',
      category: 'Image Tools',
      categorySlug: 'image',
      popular: false,
      description: 'Resize images to exact pixel dimensions with optional aspect ratio lock.',
      keywords: ['resize', 'dimensions', 'width', 'height', 'scale', 'aspect ratio', 'photo'],
    },
    {
      slug: 'jpg-to-png',
      name: 'JPG to PNG Converter',
      category: 'Image Tools',
      categorySlug: 'image',
      popular: false,
      description: 'Convert JPG and JPEG photos into lossless PNG files locally using Canvas.',
      keywords: ['jpg to png', 'jpeg', 'convert', 'image format', 'lossless'],
    },
    {
      slug: 'png-to-jpg',
      name: 'PNG to JPG Converter',
      category: 'Image Tools',
      categorySlug: 'image',
      popular: true,
      description: 'Convert transparent PNG graphics to JPG with a customizable background color.',
      keywords: ['png to jpg', 'jpeg', 'background', 'convert', 'transparent'],
    },
    {
      slug: 'image-cropper',
      name: 'Image Cropper',
      category: 'Image Tools',
      categorySlug: 'image',
      popular: false,
      description: 'Select exact crop coordinates or drag directly on your image and download.',
      keywords: ['crop', 'trim', 'cut', 'frame', 'photo', 'aspect'],
    },

    // Category B: PDF Tools
    {
      slug: 'pdf-merger',
      name: 'PDF Merger',
      category: 'PDF Tools',
      categorySlug: 'pdf',
      popular: true,
      description: 'Combine multiple PDF documents into a single file with drag-free reordering.',
      keywords: ['merge pdf', 'combine', 'join', 'documents', 'pages'],
    },
    {
      slug: 'pdf-splitter',
      name: 'PDF Splitter',
      category: 'PDF Tools',
      categorySlug: 'pdf',
      popular: false,
      description: 'Split a PDF by custom page ranges and download the exported document.',
      keywords: ['split pdf', 'separate', 'page range', 'cut pdf'],
    },
    {
      slug: 'pdf-compressor',
      name: 'PDF Compressor',
      category: 'PDF Tools',
      categorySlug: 'pdf',
      popular: false,
      description: 'Safely rewrite and strip unused PDF object overhead locally with honest reporting.',
      keywords: ['compress pdf', 'optimize pdf', 'reduce pdf size', 'shrink pdf'],
    },
    {
      slug: 'pdf-rotator',
      name: 'PDF Rotator',
      category: 'PDF Tools',
      categorySlug: 'pdf',
      popular: false,
      description: 'Rotate all or selected PDF pages by 90, 180, or 270 degrees without uploading.',
      keywords: ['rotate pdf', 'turn pages', 'orientation', 'landscape', 'portrait'],
    },
    {
      slug: 'pdf-page-extractor',
      name: 'PDF Page Extractor',
      category: 'PDF Tools',
      categorySlug: 'pdf',
      popular: false,
      description: 'Pick specific page numbers from a PDF and save them as a brand-new file.',
      keywords: ['extract pdf', 'select pages', 'subset', 'pull pages'],
    },

    // Category C: Text Tools
    {
      slug: 'word-counter',
      name: 'Word Counter',
      category: 'Text Tools',
      categorySlug: 'text',
      popular: true,
      description: 'Count words, characters, sentences, paragraphs, and estimated reading time.',
      keywords: ['word count', 'character count', 'reading time', 'sentences', 'paragraphs', 'essay'],
    },
    {
      slug: 'case-converter',
      name: 'Case Converter',
      category: 'Text Tools',
      categorySlug: 'text',
      popular: false,
      description: 'Switch text between UPPERCASE, lowercase, Title Case, Sentence case, and Toggle Case.',
      keywords: ['uppercase', 'lowercase', 'title case', 'sentence case', 'capitalize'],
    },
    {
      slug: 'text-diff-checker',
      name: 'Text Diff Checker',
      category: 'Text Tools',
      categorySlug: 'text',
      popular: false,
      description: 'Compare two blocks of text line by line to inspect additions and removals.',
      keywords: ['diff', 'compare text', 'changes', 'differences', 'compare'],
    },
    {
      slug: 'lorem-ipsum-generator',
      name: 'Lorem Ipsum Generator',
      category: 'Text Tools',
      categorySlug: 'text',
      popular: false,
      description: 'Generate placeholder paragraphs, sentences, or exact word counts for layouts.',
      keywords: ['lorem ipsum', 'placeholder text', 'dummy text', 'mockup'],
    },
    {
      slug: 'text-reverser',
      name: 'Text Reverser',
      category: 'Text Tools',
      categorySlug: 'text',
      popular: false,
      description: 'Reverse text by characters, word order, or line order in one click.',
      keywords: ['reverse text', 'backwards', 'flip lines', 'mirror'],
    },

    // Category D: Developer Tools
    {
      slug: 'json-formatter',
      name: 'JSON Formatter',
      category: 'Developer Tools',
      categorySlug: 'developer',
      popular: true,
      description: 'Validate, pretty-print, and minify JSON safely with clear syntax error messages.',
      keywords: ['json', 'format', 'pretty print', 'validate', 'minify', 'lint'],
    },
    {
      slug: 'base64-encoder-decoder',
      name: 'Base64 Encoder / Decoder',
      category: 'Developer Tools',
      categorySlug: 'developer',
      popular: false,
      description: 'Encode UTF-8 text into Base64 or decode and validate Base64 strings.',
      keywords: ['base64', 'encode', 'decode', 'utf8', 'string'],
    },
    {
      slug: 'html-minifier',
      name: 'HTML Minifier',
      category: 'Developer Tools',
      categorySlug: 'developer',
      popular: false,
      description: 'Compress HTML markup safely while preserving scripts, styles, and preformatted blocks.',
      keywords: ['minify html', 'compress html', 'optimize markup', 'web performance'],
    },
    {
      slug: 'url-encoder-decoder',
      name: 'URL Encoder / Decoder',
      category: 'Developer Tools',
      categorySlug: 'developer',
      popular: false,
      description: 'Percent-encode query parameters and decode URLs with malformed input checks.',
      keywords: ['url encode', 'url decode', 'uri', 'percent encoding', 'query string'],
    },
    {
      slug: 'color-picker',
      name: 'Color Picker',
      category: 'Developer Tools',
      categorySlug: 'developer',
      popular: false,
      description: 'Inspect colors and copy HEX, RGB, HSL codes along with WCAG contrast ratios.',
      keywords: ['color', 'hex', 'rgb', 'hsl', 'contrast', 'palette', 'swatch'],
    },

    // Category E: Calculators & Utilities
    {
      slug: 'percentage-calculator',
      name: 'Percentage Calculator',
      category: 'Calculators',
      categorySlug: 'calculators',
      popular: true,
      description: 'Compute X% of a number, percentage increase, decrease, and percentage difference.',
      keywords: ['percentage', 'percent', 'increase', 'decrease', 'difference', 'math'],
    },
    {
      slug: 'age-calculator',
      name: 'Age Calculator',
      category: 'Calculators',
      categorySlug: 'calculators',
      popular: false,
      description: 'Calculate exact age in years, months, and days with next-birthday countdown.',
      keywords: ['age', 'date of birth', 'dob', 'birthday', 'years months days'],
    },
    {
      slug: 'gst-calculator',
      name: 'GST Calculator',
      category: 'Calculators',
      categorySlug: 'calculators',
      popular: true,
      description: 'Calculate inclusive and exclusive GST with CGST and SGST breakdown for India.',
      keywords: ['gst', 'tax', 'cgst', 'sgst', 'india', 'invoice', 'inclusive', 'exclusive'],
    },
    {
      slug: 'discount-calculator',
      name: 'Discount Calculator',
      category: 'Calculators',
      categorySlug: 'calculators',
      popular: false,
      description: 'Find final sale price and total savings from original price and discount rate.',
      keywords: ['discount', 'sale price', 'savings', 'off', 'shopping'],
    },
    {
      slug: 'emi-calculator',
      name: 'EMI Calculator',
      category: 'Calculators',
      categorySlug: 'calculators',
      popular: true,
      description: 'Calculate monthly loan EMI, total interest, total repayment, and yearly amortization.',
      keywords: ['emi', 'loan', 'mortgage', 'interest', 'amortization', 'home loan', 'car loan'],
    },
  ];

  const RECENT_KEY = 'fth_recent_tools';

  function getRootPrefix() {
    return (document.body && document.body.getAttribute('data-root')) || './';
  }

  function getToolHref(slug) {
    return getRootPrefix() + 'tools/' + slug + '.html';
  }

  function searchTools(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return TOOLS_CATALOG.slice(0, 8);
    const terms = q.split(/\s+/).filter(Boolean);
    return TOOLS_CATALOG.map(function (tool) {
      let score = 0;
      const nameL = tool.name.toLowerCase();
      const catL = tool.category.toLowerCase();
      const descL = tool.description.toLowerCase();
      const kwL = tool.keywords.join(' ').toLowerCase();
      const allMatched = terms.every(function (term) {
        let hit = false;
        if (nameL === term) { score += 50; hit = true; }
        else if (nameL.startsWith(term)) { score += 30; hit = true; }
        else if (nameL.includes(term)) { score += 20; hit = true; }
        if (catL.includes(term)) { score += 12; hit = true; }
        if (kwL.includes(term)) { score += 10; hit = true; }
        if (descL.includes(term)) { score += 5; hit = true; }
        return hit;
      });
      return allMatched ? { tool: tool, score: score } : null;
    })
      .filter(Boolean)
      .sort(function (a, b) {
        return b.score - a.score || a.tool.name.localeCompare(b.tool.name);
      })
      .map(function (entry) { return entry.tool; });
  }

  function recordRecentTool(slug) {
    if (!slug) return;
    try {
      const existing = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      const filtered = existing.filter(function (s) { return s !== slug; });
      filtered.unshift(slug);
      localStorage.setItem(RECENT_KEY, JSON.stringify(filtered.slice(0, 5)));
    } catch (_err) {
      // Storage unavailable
    }
  }

  function getRecentTools() {
    try {
      const slugs = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return slugs
        .map(function (slug) {
          return TOOLS_CATALOG.find(function (t) { return t.slug === slug; });
        })
        .filter(Boolean);
    } catch (_err) {
      return [];
    }
  }

  function renderResultMarkup(tools, query) {
    const esc = window.FTHUtils ? window.FTHUtils.escapeHtml : function (s) { return String(s); };
    if (tools.length === 0) {
      return (
        '<div class="search-empty" role="status">' +
        'No tools matched "<strong>' + esc(query) + '</strong>". Try searching for Image, PDF, JSON, GST, or EMI.' +
        '</div>'
      );
    }
    return tools
      .map(function (tool, idx) {
        return (
          '<a class="search-result-item" role="option" id="search-opt-' + idx + '" aria-selected="false" href="' +
          esc(getToolHref(tool.slug)) + '">' +
          '<span><span class="search-result-name">' + esc(tool.name) + '</span>' +
          '<span class="search-result-desc">' + esc(tool.description) + '</span></span>' +
          '<span class="search-result-cat">' + esc(tool.category) + '</span>' +
          '</a>'
        );
      })
      .join('');
  }

  function bindSearchWidget(options) {
    const input = options.input;
    const resultsBox = options.resultsBox;
    const clearBtn = options.clearBtn;
    const form = options.form;
    const alwaysShow = Boolean(options.alwaysShow);
    if (!input || !resultsBox) return;

    let activeIndex = -1;

    function getItems() {
      return Array.from(resultsBox.querySelectorAll('.search-result-item'));
    }

    function setActive(index) {
      const items = getItems();
      items.forEach(function (el, i) {
        el.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
      activeIndex = index;
      if (index >= 0 && items[index]) {
        items[index].scrollIntoView({ block: 'nearest' });
      }
    }

    function updateResults() {
      const q = input.value.trim();
      if (clearBtn) clearBtn.hidden = q.length === 0;
      if (!alwaysShow && q.length === 0) {
        resultsBox.hidden = true;
        resultsBox.innerHTML = '';
        activeIndex = -1;
        return;
      }
      const matches = searchTools(q);
      resultsBox.innerHTML = renderResultMarkup(matches, q);
      resultsBox.hidden = false;
      activeIndex = matches.length > 0 ? 0 : -1;
      if (activeIndex >= 0) setActive(0);
    }

    input.addEventListener('input', updateResults);

    input.addEventListener('focus', function () {
      if (alwaysShow || input.value.trim().length > 0) {
        updateResults();
      }
    });

    input.addEventListener('keydown', function (e) {
      const items = getItems();
      if (e.key === 'ArrowDown') {
        if (resultsBox.hidden) updateResults();
        if (items.length > 0) {
          e.preventDefault();
          setActive((activeIndex + 1) % items.length);
        }
      } else if (e.key === 'ArrowUp') {
        if (items.length > 0) {
          e.preventDefault();
          setActive((activeIndex - 1 + items.length) % items.length);
        }
      } else if (e.key === 'Enter') {
        if (activeIndex >= 0 && items[activeIndex]) {
          e.preventDefault();
          if (window.FTHSeo) window.FTHSeo.trackEvent('search_performed', { query: input.value.trim() });
          window.location.href = items[activeIndex].getAttribute('href');
        }
      } else if (e.key === 'Escape') {
        if (!alwaysShow) {
          resultsBox.hidden = true;
        }
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        clearBtn.hidden = true;
        updateResults();
        input.focus();
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const q = input.value.trim();
        if (window.FTHSeo && q) window.FTHSeo.trackEvent('search_performed', { query: q });
        updateResults();
        const items = getItems();
        if (items.length === 1) {
          window.location.href = items[0].getAttribute('href');
        }
      });
    }

    if (!alwaysShow) {
      document.addEventListener('click', function (e) {
        if (!resultsBox.contains(e.target) && e.target !== input && e.target !== clearBtn) {
          resultsBox.hidden = true;
        }
      });
    } else {
      updateResults();
    }
  }

  function renderRecentlyUsed() {
    const container = document.getElementById('recent-tools-bar');
    if (!container) return;
    const recent = getRecentTools();
    if (recent.length === 0) {
      container.hidden = true;
      return;
    }
    const esc = window.FTHUtils ? window.FTHUtils.escapeHtml : function (s) { return String(s); };
    container.hidden = false;
    container.innerHTML =
      '<span>Recently used:</span>' +
      recent
        .map(function (tool, idx) {
          return (
            (idx > 0 ? '<span class="meta-sep" aria-hidden="true">·</span>' : '') +
            '<a href="' + esc(getToolHref(tool.slug)) + '">' + esc(tool.name) + '</a>'
          );
        })
        .join('');
  }

  window.FTHSearch = {
    catalog: TOOLS_CATALOG,
    searchTools: searchTools,
    recordRecentTool: recordRecentTool,
    getRecentTools: getRecentTools,
    bindSearchWidget: bindSearchWidget,
    renderRecentlyUsed: renderRecentlyUsed,
  };
})();
