/* FreeToolsHub — Pure Deterministic Utility Functions (Browser + Node Testable) */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.FTHUtils = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const exp = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    const val = bytes / Math.pow(1024, exp);
    return (exp === 0 ? Math.round(val) : val.toFixed(2)) + ' ' + units[exp];
  }

  function formatNumber(num, maxDecimals, minDecimals) {
    if (!Number.isFinite(num)) return '0';
    const maxD = typeof maxDecimals === 'number' ? maxDecimals : 2;
    const minD = typeof minDecimals === 'number' ? minDecimals : 0;
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: minD,
      maximumFractionDigits: maxD,
    }).format(num);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function validateFile(file, allowedMimePrefixes, allowedExtensions, maxBytes) {
    if (!file) {
      return { ok: false, error: 'Please select a file before continuing.' };
    }
    if (file.size === 0) {
      return { ok: false, error: 'The selected file is empty (0 bytes).' };
    }
    if (maxBytes && file.size > maxBytes) {
      return {
        ok: false,
        error: 'File "' + file.name + '" exceeds the ' + formatBytes(maxBytes) + ' browser processing limit.',
      };
    }
    const lowerName = (file.name || '').toLowerCase();
    const mimeOk =
      !allowedMimePrefixes ||
      allowedMimePrefixes.length === 0 ||
      allowedMimePrefixes.some(function (m) {
        return file.type && file.type.toLowerCase().indexOf(m) === 0;
      });
    const extOk =
      !allowedExtensions ||
      allowedExtensions.length === 0 ||
      allowedExtensions.some(function (ext) {
        return lowerName.endsWith(ext);
      });
    if (!mimeOk && !extOk) {
      return {
        ok: false,
        error: 'Unsupported file format for "' + file.name + '". Allowed: ' + allowedExtensions.join(', ') + '.',
      };
    }
    return { ok: true };
  }

  /* Page range parser for PDF Splitter & Page Extractor (1-based input -> sorted unique 0-based indices) */
  function parsePageRanges(rangeStr, totalPages) {
    if (!Number.isInteger(totalPages) || totalPages < 1) {
      return { ok: false, error: 'Document must contain at least 1 page.' };
    }
    const raw = String(rangeStr || '').trim();
    if (!raw) {
      return { ok: false, error: 'Enter at least one page number or range (for example: 1-3, 5).' };
    }
    const tokens = raw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (tokens.length === 0) {
      return { ok: false, error: 'Enter valid page numbers separated by commas.' };
    }
    const seen = new Set();
    const indices = [];
    for (let i = 0; i < tokens.length; i++) {
      const part = tokens[i];
      if (/^\d+$/.test(part)) {
        const pageNum = parseInt(part, 10);
        if (pageNum < 1 || pageNum > totalPages) {
          return { ok: false, error: 'Page ' + pageNum + ' is out of range (1 to ' + totalPages + ').' };
        }
        if (!seen.has(pageNum - 1)) {
          seen.add(pageNum - 1);
          indices.push(pageNum - 1);
        }
      } else if (/^\d+\s*-\s*\d+$/.test(part)) {
        const bounds = part.split('-').map(function (b) { return parseInt(b.trim(), 10); });
        const start = bounds[0];
        const end = bounds[1];
        if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
          return { ok: false, error: 'Range "' + part + '" is outside pages 1 to ' + totalPages + '.' };
        }
        if (start > end) {
          return { ok: false, error: 'Range "' + part + '" has a start page greater than its end page.' };
        }
        for (let p = start; p <= end; p++) {
          if (!seen.has(p - 1)) {
            seen.add(p - 1);
            indices.push(p - 1);
          }
        }
      } else {
        return { ok: false, error: 'Invalid page syntax "' + part + '". Use numbers and ranges like 1-3, 5.' };
      }
    }
    return { ok: true, indices: indices };
  }

  /* CATEGORY C: TEXT TOOLS */

  function analyzeText(text) {
    const raw = String(text || '');
    const trimmed = raw.trim();
    const characters = raw.length;
    const charactersNoSpaces = raw.replace(/\s/g, '').length;
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
    const sentences = trimmed
      ? trimmed
          .split(/[.!?]+(?:\s|$)/)
          .map(function (s) { return s.trim(); })
          .filter(Boolean).length
      : 0;
    const paragraphs = trimmed
      ? trimmed
          .split(/\n\s*\n+/)
          .map(function (p) { return p.trim(); })
          .filter(Boolean).length
      : 0;
    const readingTimeMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));
    const readingTimeLabel = words === 0 ? '0 min' : (words < 200 ? '< 1 min' : readingTimeMinutes + ' min');
    return {
      words: words,
      characters: characters,
      charactersNoSpaces: charactersNoSpaces,
      sentences: sentences,
      paragraphs: paragraphs,
      readingTimeMinutes: readingTimeMinutes,
      readingTimeLabel: readingTimeLabel,
    };
  }

  function convertCase(text, mode) {
    const str = String(text || '');
    switch (mode) {
      case 'upper':
        return str.toUpperCase();
      case 'lower':
        return str.toLowerCase();
      case 'title':
        return str.toLowerCase().replace(/(^|[\s\-_/([{"'])(\p{L})/gu, function (_, sep, ch) {
          return sep + ch.toUpperCase();
        });
      case 'sentence':
        return str
          .toLowerCase()
          .replace(/(^\s*|[.!?]\s+|\n\s*)(\p{L})/gu, function (_, sep, ch) {
            return sep + ch.toUpperCase();
          });
      case 'toggle':
        return Array.from(str)
          .map(function (ch) {
            const up = ch.toUpperCase();
            const lo = ch.toLowerCase();
            if (ch === up && ch !== lo) return lo;
            if (ch === lo && ch !== up) return up;
            return ch;
          })
          .join('');
      default:
        return str;
    }
  }

  function diffTexts(original, modified) {
    const a = String(original || '').replace(/\r\n/g, '\n').split('\n');
    const b = String(modified || '').replace(/\r\n/g, '\n').split('\n');
    if (original === '' && modified === '') {
      return { lines: [], addedCount: 0, removedCount: 0, unchangedCount: 0 };
    }
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, function () {
      return new Int32Array(n + 1);
    });
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (a[i] === b[j]) {
          dp[i][j] = dp[i + 1][j + 1] + 1;
        } else {
          dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
      }
    }
    const lines = [];
    let i = 0;
    let j = 0;
    let addedCount = 0;
    let removedCount = 0;
    let unchangedCount = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) {
        lines.push({ type: 'equal', text: a[i], leftLine: i + 1, rightLine: j + 1 });
        unchangedCount++;
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        lines.push({ type: 'removed', text: a[i], leftLine: i + 1, rightLine: null });
        removedCount++;
        i++;
      } else {
        lines.push({ type: 'added', text: b[j], leftLine: null, rightLine: j + 1 });
        addedCount++;
        j++;
      }
    }
    while (i < m) {
      lines.push({ type: 'removed', text: a[i], leftLine: i + 1, rightLine: null });
      removedCount++;
      i++;
    }
    while (j < n) {
      lines.push({ type: 'added', text: b[j], leftLine: null, rightLine: j + 1 });
      addedCount++;
      j++;
    }
    return {
      lines: lines,
      addedCount: addedCount,
      removedCount: removedCount,
      unchangedCount: unchangedCount,
    };
  }

  const LOREM_BANK = [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
    'Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos.',
    'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
    'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.',
    'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque.',
    'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat.',
    'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates.',
  ];

  function generateLoremIpsum(unit, count, startClassic) {
    const qty = Math.max(1, Math.min(200, Math.floor(Number(count) || 1)));
    const classic = startClassic !== false;
    const startOffset = classic ? 0 : 4;

    if (unit === 'words') {
      const wordsPool = LOREM_BANK.slice(startOffset).concat(LOREM_BANK.slice(0, startOffset)).join(' ').split(/\s+/);
      const out = [];
      for (let i = 0; i < qty; i++) {
        out.push(wordsPool[i % wordsPool.length]);
      }
      let result = out.join(' ').replace(/[,;:]$/, '');
      if (!/[.!?]$/.test(result)) result += '.';
      return result.charAt(0).toUpperCase() + result.slice(1);
    }

    if (unit === 'sentences') {
      const out = [];
      for (let i = 0; i < qty; i++) {
        out.push(LOREM_BANK[(startOffset + i) % LOREM_BANK.length]);
      }
      return out.join(' ');
    }

    const paragraphs = [];
    for (let p = 0; p < qty; p++) {
      const sentences = [];
      for (let s = 0; s < 4; s++) {
        sentences.push(LOREM_BANK[(startOffset + p * 4 + s) % LOREM_BANK.length]);
      }
      paragraphs.push(sentences.join(' '));
    }
    return paragraphs.join('\n\n');
  }

  function reverseText(text, mode) {
    const str = String(text || '');
    if (mode === 'words') {
      return str
        .split('\n')
        .map(function (line) {
          return line.trim() ? line.split(/(\s+)/).reverse().join('') : line;
        })
        .join('\n');
    }
    if (mode === 'lines') {
      return str.replace(/\r\n/g, '\n').split('\n').reverse().join('\n');
    }
    return Array.from(str).reverse().join('');
  }

  /* CATEGORY D: DEVELOPER TOOLS */

  function formatJson(input, spaces) {
    const raw = String(input || '').trim();
    if (!raw) {
      return { ok: false, error: 'Please paste JSON input to format or validate.' };
    }
    try {
      const parsed = JSON.parse(raw);
      const indent = spaces === 0 ? 0 : (Number(spaces) || 2);
      const output = indent === 0 ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
      return { ok: true, output: output, type: Array.isArray(parsed) ? 'Array' : typeof parsed };
    } catch (err) {
      return { ok: false, error: 'Invalid JSON syntax: ' + (err && err.message ? err.message : 'Unable to parse.') };
    }
  }

  function encodeBase64(text) {
    const str = String(text);
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return { ok: true, output: btoa(binary) };
  }

  function decodeBase64(b64) {
    const cleaned = String(b64 || '').replace(/\s+/g, '');
    if (!cleaned) {
      return { ok: false, error: 'Please enter a Base64 string to decode.' };
    }
    if (cleaned.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned)) {
      return { ok: false, error: 'Invalid Base64 input. Ensure characters are A-Z, a-z, 0-9, +, / with valid padding.' };
    }
    try {
      const binary = atob(cleaned);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
      return { ok: true, output: decoded };
    } catch (err) {
      return { ok: false, error: 'Could not decode Base64 input: ' + err.message };
    }
  }

  function minifyHtml(html) {
    const source = String(html || '');
    if (!source.trim()) {
      return { ok: false, error: 'Please enter HTML markup to minify.' };
    }
    const preserved = [];
    let working = source.replace(/<(pre|code|textarea|script|style)(\b[^>]*)?>[\s\S]*?<\/\1>/gi, function (match) {
      const token = '___FTH_BLOCK_' + preserved.length + '___';
      preserved.push(match);
      return token;
    });

    working = working
      .replace(/<!--(?!\[if)[\s\S]*?-->/g, '')
      .replace(/\s+/g, ' ')
      .replace(/>\s+</g, '><')
      .replace(/\s+>/g, '>')
      .replace(/<\s+/g, '<')
      .trim();

    for (let i = 0; i < preserved.length; i++) {
      working = working.replace('___FTH_BLOCK_' + i + '___', preserved[i]);
    }

    const originalBytes = new TextEncoder().encode(source).length;
    const minifiedBytes = new TextEncoder().encode(working).length;
    const savedBytes = Math.max(0, originalBytes - minifiedBytes);
    const reductionPercent = originalBytes > 0 ? (savedBytes / originalBytes) * 100 : 0;

    return {
      ok: true,
      output: working,
      originalBytes: originalBytes,
      minifiedBytes: minifiedBytes,
      savedBytes: savedBytes,
      reductionPercent: reductionPercent,
    };
  }

  function encodeUrlText(text, mode) {
    const str = String(text || '');
    if (!str) return { ok: false, error: 'Please enter text or a URL to encode.' };
    try {
      const output = mode === 'full' ? encodeURI(str) : encodeURIComponent(str);
      return { ok: true, output: output };
    } catch (err) {
      return { ok: false, error: 'Encoding failed: ' + err.message };
    }
  }

  function decodeUrlText(text, mode) {
    const str = String(text || '');
    if (!str) return { ok: false, error: 'Please enter an encoded URL string to decode.' };
    try {
      const output = mode === 'full' ? decodeURI(str) : decodeURIComponent(str.replace(/\+/g, '%20'));
      return { ok: true, output: output };
    } catch (_err) {
      return {
        ok: false,
        error: 'Malformed percent-encoding detected (for example an incomplete % sequence). Check the input string.',
      };
    }
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function hexToRgb(hex) {
    let clean = String(hex || '').trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
      return null;
    }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = function (v) {
      return clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0').toUpperCase();
    };
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  function rgbToHsl(r, g, b) {
    const rn = clamp(r, 0, 255) / 255;
    const gn = clamp(g, 0, 255) / 255;
    const bn = clamp(b, 0, 255) / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    const l = (max + min) / 2;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d !== 0) {
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    return {
      h: Math.round(h),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  }

  function relativeLuminance(rgb) {
    const ch = [rgb.r, rgb.g, rgb.b].map(function (v) {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }

  function contrastRatio(rgbA, rgbB) {
    const l1 = relativeLuminance(rgbA);
    const l2 = relativeLuminance(rgbB);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  /* CATEGORY E: CALCULATORS */

  function calcPercentOf(percent, base) {
    if (!Number.isFinite(percent) || !Number.isFinite(base)) {
      return { ok: false, error: 'Enter valid numbers for both percentage and base value.' };
    }
    return { ok: true, result: (percent / 100) * base };
  }

  function calcPercentIncrease(base, percent) {
    if (!Number.isFinite(base) || !Number.isFinite(percent)) {
      return { ok: false, error: 'Enter valid numeric values.' };
    }
    const delta = base * (percent / 100);
    return { ok: true, delta: delta, result: base + delta };
  }

  function calcPercentDecrease(base, percent) {
    if (!Number.isFinite(base) || !Number.isFinite(percent)) {
      return { ok: false, error: 'Enter valid numeric values.' };
    }
    const delta = base * (percent / 100);
    return { ok: true, delta: delta, result: base - delta };
  }

  function calcPercentDifference(valA, valB) {
    if (!Number.isFinite(valA) || !Number.isFinite(valB)) {
      return { ok: false, error: 'Enter valid numbers for both values.' };
    }
    const avg = (Math.abs(valA) + Math.abs(valB)) / 2;
    if (avg === 0) {
      return { ok: true, difference: 0, percentDiff: 0 };
    }
    const diff = Math.abs(valA - valB);
    return { ok: true, difference: diff, percentDiff: (diff / avg) * 100 };
  }

  function calculateAge(dobStr, asOfStr) {
    if (!dobStr) {
      return { ok: false, error: 'Please enter a valid date of birth.' };
    }
    const parseIso = function (s) {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s).trim());
      if (!m) return null;
      const y = parseInt(m[1], 10);
      const mo = parseInt(m[2], 10) - 1;
      const d = parseInt(m[3], 10);
      const dt = new Date(Date.UTC(y, mo, d));
      if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d) {
        return null;
      }
      return dt;
    };

    const dob = parseIso(dobStr);
    if (!dob) {
      return { ok: false, error: 'Date of birth is invalid. Use YYYY-MM-DD format.' };
    }

    let asOf;
    if (asOfStr) {
      asOf = parseIso(asOfStr);
      if (!asOf) return { ok: false, error: 'Target calculation date is invalid.' };
    } else {
      const now = new Date();
      asOf = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    }

    if (dob.getTime() > asOf.getTime()) {
      return { ok: false, error: 'Date of birth cannot be in the future relative to the target date.' };
    }

    let years = asOf.getUTCFullYear() - dob.getUTCFullYear();
    let months = asOf.getUTCMonth() - dob.getUTCMonth();
    let days = asOf.getUTCDate() - dob.getUTCDate();

    if (days < 0) {
      months -= 1;
      const prevMonthLastDay = new Date(Date.UTC(asOf.getUTCFullYear(), asOf.getUTCMonth(), 0)).getUTCDate();
      days += prevMonthLastDay;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.round((asOf.getTime() - dob.getTime()) / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    let nextBday = new Date(Date.UTC(asOf.getUTCFullYear(), dob.getUTCMonth(), dob.getUTCDate()));
    if (nextBday.getTime() <= asOf.getTime()) {
      nextBday = new Date(Date.UTC(asOf.getUTCFullYear() + 1, dob.getUTCMonth(), dob.getUTCDate()));
    }
    const daysToNextBirthday = Math.round((nextBday.getTime() - asOf.getTime()) / 86400000);

    return {
      ok: true,
      years: years,
      months: months,
      days: days,
      totalDays: totalDays,
      totalWeeks: totalWeeks,
      totalMonths: totalMonths,
      daysToNextBirthday: daysToNextBirthday,
    };
  }

  function calculateGst(opts) {
    const amount = Number(opts.amount);
    const rate = Number(opts.rate);
    const mode = opts.mode === 'inclusive' ? 'inclusive' : 'exclusive';

    if (!Number.isFinite(amount) || amount < 0) {
      return { ok: false, error: 'Enter a valid non-negative amount.' };
    }
    if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
      return { ok: false, error: 'Enter a GST rate between 0% and 100%.' };
    }

    let netAmount;
    let gstAmount;
    let totalAmount;

    if (mode === 'exclusive') {
      netAmount = amount;
      gstAmount = (amount * rate) / 100;
      totalAmount = netAmount + gstAmount;
    } else {
      totalAmount = amount;
      netAmount = rate === 0 ? amount : amount / (1 + rate / 100);
      gstAmount = totalAmount - netAmount;
    }

    return {
      ok: true,
      mode: mode,
      rate: rate,
      netAmount: netAmount,
      gstAmount: gstAmount,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
      totalAmount: totalAmount,
    };
  }

  function calculateDiscount(opts) {
    const originalPrice = Number(opts.originalPrice);
    const discountPercent = Number(opts.discountPercent);
    if (!Number.isFinite(originalPrice) || originalPrice < 0) {
      return { ok: false, error: 'Enter a valid original price (0 or greater).' };
    }
    if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
      return { ok: false, error: 'Discount percentage must be between 0% and 100%.' };
    }
    const amountSaved = (originalPrice * discountPercent) / 100;
    const finalPrice = originalPrice - amountSaved;
    return {
      ok: true,
      originalPrice: originalPrice,
      discountPercent: discountPercent,
      amountSaved: amountSaved,
      finalPrice: finalPrice,
    };
  }

  function calculateEmi(opts) {
    const principal = Number(opts.principal);
    const annualRate = Number(opts.annualRate);
    const tenureValue = Number(opts.tenureValue);
    const tenureUnit = opts.tenureUnit === 'months' ? 'months' : 'years';

    if (!Number.isFinite(principal) || principal <= 0) {
      return { ok: false, error: 'Loan amount must be greater than 0.' };
    }
    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      return { ok: false, error: 'Annual interest rate must be between 0% and 100%.' };
    }
    if (!Number.isFinite(tenureValue) || tenureValue <= 0) {
      return { ok: false, error: 'Loan tenure must be greater than 0.' };
    }

    const months = tenureUnit === 'years' ? Math.round(tenureValue * 12) : Math.round(tenureValue);
    if (months < 1 || months > 600) {
      return { ok: false, error: 'Loan tenure must be between 1 month and 50 years (600 months).' };
    }

    const monthlyRate = annualRate / 12 / 100;
    let emi;
    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    let balance = principal;
    let totalInterest = 0;
    const yearlyMap = new Map();

    for (let m = 1; m <= months; m++) {
      const interestForMonth = balance * monthlyRate;
      let principalForMonth = emi - interestForMonth;
      if (m === months || principalForMonth > balance) {
        principalForMonth = balance;
      }
      balance = Math.max(0, balance - principalForMonth);
      totalInterest += interestForMonth;

      const yearNum = Math.ceil(m / 12);
      const entry = yearlyMap.get(yearNum) || {
        year: yearNum,
        principalPaid: 0,
        interestPaid: 0,
        totalPaid: 0,
        endingBalance: balance,
      };
      entry.principalPaid += principalForMonth;
      entry.interestPaid += interestForMonth;
      entry.totalPaid += principalForMonth + interestForMonth;
      entry.endingBalance = balance;
      yearlyMap.set(yearNum, entry);
    }

    const totalRepayment = principal + totalInterest;
    return {
      ok: true,
      principal: principal,
      annualRate: annualRate,
      months: months,
      emi: emi,
      totalInterest: totalInterest,
      totalRepayment: totalRepayment,
      yearlySummary: Array.from(yearlyMap.values()),
    };
  }

  return {
    formatBytes: formatBytes,
    formatNumber: formatNumber,
    escapeHtml: escapeHtml,
    validateFile: validateFile,
    parsePageRanges: parsePageRanges,
    analyzeText: analyzeText,
    convertCase: convertCase,
    diffTexts: diffTexts,
    generateLoremIpsum: generateLoremIpsum,
    reverseText: reverseText,
    formatJson: formatJson,
    encodeBase64: encodeBase64,
    decodeBase64: decodeBase64,
    minifyHtml: minifyHtml,
    encodeUrlText: encodeUrlText,
    decodeUrlText: decodeUrlText,
    hexToRgb: hexToRgb,
    rgbToHex: rgbToHex,
    rgbToHsl: rgbToHsl,
    contrastRatio: contrastRatio,
    calcPercentOf: calcPercentOf,
    calcPercentIncrease: calcPercentIncrease,
    calcPercentDecrease: calcPercentDecrease,
    calcPercentDifference: calcPercentDifference,
    calculateAge: calculateAge,
    calculateGst: calculateGst,
    calculateDiscount: calculateDiscount,
    calculateEmi: calculateEmi,
  };
});
