import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const U = require('../assets/js/utilities.js');

const ROOT = path.resolve(process.cwd());

test('Word Counter analyzes words, characters, sentences, paragraphs, and reading time', () => {
  const sample = 'Hello world! This is a test.\n\nSecond paragraph has four words.';
  const res = U.analyzeText(sample);
  assert.equal(res.words, 11);
  assert.equal(res.sentences, 3);
  assert.equal(res.paragraphs, 2);
  assert.equal(res.characters, sample.length);
  assert.equal(res.charactersNoSpaces, sample.replace(/\s/g, '').length);
  assert.equal(res.readingTimeLabel, '< 1 min');

  const empty = U.analyzeText('   ');
  assert.equal(empty.words, 0);
  assert.equal(empty.readingTimeLabel, '0 min');
});

test('Case Converter handles all 5 modes accurately', () => {
  assert.equal(U.convertCase('hello world', 'upper'), 'HELLO WORLD');
  assert.equal(U.convertCase('HELLO WORLD', 'lower'), 'hello world');
  assert.equal(U.convertCase('free online tools', 'title'), 'Free Online Tools');
  assert.equal(U.convertCase('HELLO WORLD. HOW ARE YOU?', 'sentence'), 'Hello world. How are you?');
  assert.equal(U.convertCase('AbC 123', 'toggle'), 'aBc 123');
});

test('Text Diff Checker detects added, removed, and unchanged lines', () => {
  const res = U.diffTexts('line1\nline2\nline3', 'line1\nline2-edited\nline3\nline4');
  assert.equal(res.unchangedCount, 2);
  assert.equal(res.removedCount, 1);
  assert.equal(res.addedCount, 2);
});

test('Lorem Ipsum Generator produces requested paragraphs, sentences, and word counts', () => {
  const paras = U.generateLoremIpsum('paragraphs', 3, true).split('\n\n');
  assert.equal(paras.length, 3);
  assert.ok(paras[0].startsWith('Lorem ipsum'));

  const words = U.generateLoremIpsum('words', 15, true).split(/\s+/);
  assert.equal(words.length, 15);
});

test('Text Reverser flips characters, words, and lines', () => {
  assert.equal(U.reverseText('abc', 'chars'), 'cba');
  assert.equal(U.reverseText('one two three', 'words'), 'three two one');
  assert.equal(U.reverseText('first\nsecond\nthird', 'lines'), 'third\nsecond\nfirst');
});

test('JSON Formatter validates, pretty-prints, minifies, and reports syntax errors', () => {
  const pretty = U.formatJson('{"a":1,"b":[2,3]}', 2);
  assert.equal(pretty.ok, true);
  assert.ok(pretty.output.includes('\n  "a": 1'));

  const min = U.formatJson('{\n  "a": 1\n}', 0);
  assert.equal(min.ok, true);
  assert.equal(min.output, '{"a":1}');

  const bad = U.formatJson('{a: 1}', 2);
  assert.equal(bad.ok, false);
  assert.match(bad.error, /Invalid JSON syntax/i);
});

test('Base64 Encoder/Decoder handles UTF-8 safely and rejects invalid Base64', () => {
  const enc = U.encodeBase64('FreeToolsHub ₹100 ✓');
  assert.equal(enc.ok, true);
  const dec = U.decodeBase64(enc.output);
  assert.equal(dec.ok, true);
  assert.equal(dec.output, 'FreeToolsHub ₹100 ✓');

  const bad = U.decodeBase64('not-valid-base64!!!');
  assert.equal(bad.ok, false);
});

test('HTML Minifier shrinks markup while preserving <pre> whitespace', () => {
  const src = '<!-- comment -->\n<div>\n  <p>Hello</p>\n  <pre>  keep   spaces  </pre>\n</div>';
  const res = U.minifyHtml(src);
  assert.equal(res.ok, true);
  assert.ok(!res.output.includes('comment'));
  assert.ok(res.output.includes('<pre>  keep   spaces  </pre>'));
  assert.ok(res.minifiedBytes < res.originalBytes);
});

test('URL Encoder/Decoder handles components and catches malformed percent sequences', () => {
  const enc = U.encodeUrlText('GST 18% & CGST', 'component');
  assert.equal(enc.output, 'GST%2018%25%20%26%20CGST');
  const dec = U.decodeUrlText(enc.output, 'component');
  assert.equal(dec.output, 'GST 18% & CGST');

  const malformed = U.decodeUrlText('%E0%A4%A', 'component');
  assert.equal(malformed.ok, false);
});

test('Color Picker converts HEX, RGB, HSL and computes WCAG contrast ratio', () => {
  const rgb = U.hexToRgb('#6C4CF1');
  assert.deepEqual(rgb, { r: 108, g: 76, b: 241 });
  assert.equal(U.rgbToHex(108, 76, 241), '#6C4CF1');
  const hsl = U.rgbToHsl(108, 76, 241);
  assert.equal(hsl.h, 252);
  const ratio = U.contrastRatio(rgb, { r: 255, g: 255, b: 255 });
  assert.ok(ratio > 5.0 && ratio < 5.5);
});

test('Percentage Calculator formulas are exact', () => {
  assert.equal(U.calcPercentOf(15, 2400).result, 360);
  assert.equal(U.calcPercentIncrease(1000, 12).result, 1120);
  assert.equal(U.calcPercentDecrease(1000, 20).result, 800);
  assert.ok(Math.abs(U.calcPercentDifference(80, 100).percentDiff - 22.2222) < 0.01);
});

test('Age Calculator computes exact years/months/days and rejects future dates', () => {
  const age = U.calculateAge('2000-02-29', '2026-12-14');
  assert.equal(age.ok, true);
  assert.equal(age.years, 26);
  assert.equal(age.months, 9);
  assert.equal(age.days, 15);

  const future = U.calculateAge('2030-01-01', '2026-12-14');
  assert.equal(future.ok, false);
});

test('GST Calculator computes exclusive, inclusive, CGST, and SGST accurately', () => {
  const excl = U.calculateGst({ amount: 10000, rate: 18, mode: 'exclusive' });
  assert.equal(excl.ok, true);
  assert.equal(excl.netAmount, 10000);
  assert.equal(excl.gstAmount, 1800);
  assert.equal(excl.cgst, 900);
  assert.equal(excl.sgst, 900);
  assert.equal(excl.totalAmount, 11800);

  const incl = U.calculateGst({ amount: 11800, rate: 18, mode: 'inclusive' });
  assert.equal(incl.ok, true);
  assert.ok(Math.abs(incl.netAmount - 10000) < 0.001);
  assert.ok(Math.abs(incl.gstAmount - 1800) < 0.001);
});

test('Discount Calculator computes savings and final price accurately', () => {
  const res = U.calculateDiscount({ originalPrice: 2500, discountPercent: 25 });
  assert.equal(res.ok, true);
  assert.equal(res.amountSaved, 625);
  assert.equal(res.finalPrice, 1875);
});

test('EMI Calculator computes accurate EMI, total interest, 0% rate, and amortization', () => {
  const res = U.calculateEmi({ principal: 1000000, annualRate: 8.5, tenureValue: 20, tenureUnit: 'years' });
  assert.equal(res.ok, true);
  assert.equal(res.months, 240);
  assert.ok(Math.abs(res.emi - 8678.23) < 0.05);
  assert.equal(res.yearlySummary.length, 20);
  assert.ok(res.yearlySummary[19].endingBalance < 0.01);

  const zeroRate = U.calculateEmi({ principal: 12000, annualRate: 0, tenureValue: 12, tenureUnit: 'months' });
  assert.equal(zeroRate.ok, true);
  assert.equal(zeroRate.emi, 1000);
  assert.equal(zeroRate.totalInterest, 0);
});

test('PDF page range parser validates numbers, ranges, and out-of-bounds input', () => {
  const ok = U.parsePageRanges('1, 3-5', 8);
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.indices, [0, 2, 3, 4]);

  const oob = U.parsePageRanges('1-10', 5);
  assert.equal(oob.ok, false);
  const inverted = U.parsePageRanges('5-2', 8);
  assert.equal(inverted.ok, false);
});

test('Static site audit: all 48 HTML pages exist, have unique SEO titles/descriptions, zero broken relative links, and zero fake metadata', () => {
  const htmlFiles: string[] = [];
  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (['node_modules', 'dist', '.git', '.playwright-cli', 'scripts', 'tests', 'src'].includes(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) htmlFiles.push(full);
    }
  }
  walk(ROOT);
  assert.equal(htmlFiles.length, 48, 'Expected 48 static HTML files (home + 404 + all-tools + 5 categories + 25 tools + guides index + 8 guides + 6 info pages)');

  const titles = new Set<string>();
  const descs = new Set<string>();

  for (const file of htmlFiles) {
    const content = fs.readFileSync(file, 'utf-8');
    const titleMatch = /<title>([^<]+)<\/title>/.exec(content);
    const descMatch = /<meta name="description" content="([^"]+)">/.exec(content);
    assert.ok(titleMatch, `Missing <title> in ${file}`);
    assert.ok(descMatch, `Missing meta description in ${file}`);
    assert.ok(!titles.has(titleMatch[1]), `Duplicate <title> "${titleMatch[1]}" in ${file}`);
    assert.ok(!descs.has(descMatch[1]), `Duplicate meta description in ${file}`);
    titles.add(titleMatch[1]);
    descs.add(descMatch[1]);

    assert.ok(content.includes('<link rel="canonical"'), `Missing canonical tag in ${file}`);
    assert.ok(content.includes('property="og:title"'), `Missing og:title in ${file}`);
    assert.ok(content.includes('<h1'), `Missing <h1> in ${file}`);
    assert.ok(!content.includes('aggregateRating'), `Forbidden fake aggregateRating in ${file}`);
    assert.ok(!content.includes('ca-pub-'), `Forbidden arbitrary AdSense publisher ID in ${file}`);

    // Verify all relative href and src links resolve to existing files
    const relRefs = [...content.matchAll(/(?:href|src)="(\.\.?\/[^"#?]+)"/g)];
    for (const m of relRefs) {
      const target = path.resolve(path.dirname(file), m[1]);
      assert.ok(fs.existsSync(target), `Broken relative link "${m[1]}" in ${path.relative(ROOT, file)} -> ${target}`);
    }
  }

  // Ensure zero eval() in client JS
  for (const jsFile of ['utilities.js', 'app.js', 'search.js', 'seo.js', 'tools.js']) {
    const js = fs.readFileSync(path.join(ROOT, 'assets/js', jsFile), 'utf-8');
    assert.ok(!/\beval\s*\(/.test(js), `Forbidden eval() found in ${jsFile}`);
  }
});
