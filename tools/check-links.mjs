import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const outputRoot = 'dist';
const siteOrigin = 'https://lizard-isana.github.io';
const base = '/orb.js-docs/';

async function filesUnder(directory) {
  const files = [];
  async function visit(current) {
    for (const entry of await fs.readdir(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) await visit(absolute);
      else files.push(absolute);
    }
  }
  await visit(directory);
  return files.sort();
}

function publicPathFor(file) {
  const relative = path.relative(outputRoot, file).split(path.sep).join('/');
  if (relative === 'index.html') return base;
  if (relative.endsWith('/index.html')) return `${base}${relative.slice(0, -'index.html'.length)}`;
  return `${base}${relative}`;
}

function candidatesFor(pathname) {
  const relative = decodeURIComponent(pathname.slice(base.length)).replace(/\/+$/, '');
  if (relative === '') return ['dist/index.html'];
  if (path.extname(relative)) return [`dist/${relative}`];
  return [`dist/${relative}`, `dist/${relative}/index.html`, `dist/${relative}.html`]
    .map((candidate) => path.normalize(candidate));
}

function decodeFragment(hash) {
  if (!hash) return '';
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
}

const files = await filesUnder(outputRoot);
const htmlFiles = files.filter((entry) => entry.endsWith('.html'));
const available = new Set(files.map((file) => path.resolve(file)));
const htmlByFile = new Map();
const idsByFile = new Map();

for (const file of htmlFiles) {
  const html = await fs.readFile(file, 'utf8');
  htmlByFile.set(file, html);
  idsByFile.set(file, new Set(
    [...html.matchAll(/\bid=(?:"([^"]+)"|'([^']+)')/g)]
      .map((match) => match[1] ?? match[2])
  ));
}

const failures = [];
let checkedLinks = 0;
let checkedFragments = 0;

for (const file of htmlFiles) {
  const sourceUrl = new URL(publicPathFor(file), siteOrigin);
  const sourceIsJapanese = sourceUrl.pathname === `${base}ja/` || sourceUrl.pathname.startsWith(`${base}ja/`);

  for (const match of htmlByFile.get(file).matchAll(/\bhref=(?:"([^"]+)"|'([^']+)')/g)) {
    const href = match[1] ?? match[2];
    if (/^(?:mailto:|tel:|javascript:|data:)/i.test(href)) continue;

    let targetUrl;
    try {
      targetUrl = new URL(href, sourceUrl);
    } catch {
      failures.push(`${file}: invalid URL ${href}`);
      continue;
    }
    if (targetUrl.origin !== siteOrigin) continue;
    checkedLinks += 1;

    if (!targetUrl.pathname.startsWith(base)) {
      failures.push(`${file}: internal link escapes the configured base path: ${href}`);
      continue;
    }

    // Starlight emits a language-alternate URL for its generated default 404,
    // although Astro produces only one root 404 document.
    if (file === 'dist/404.html' && targetUrl.pathname === `${base}ja/404/`) continue;

    const candidates = candidatesFor(targetUrl.pathname);
    const targetFile = candidates.find((candidate) => available.has(path.resolve(candidate)));
    if (!targetFile) {
      failures.push(`${file}: missing internal target ${href}`);
      continue;
    }

    const hrefIsAbsoluteUrl = /^[a-z][a-z0-9+.-]*:/i.test(href);
    const targetIsHtml = targetFile.endsWith('.html');
    const targetIsJapanese = targetUrl.pathname === `${base}ja` || targetUrl.pathname.startsWith(`${base}ja/`);
    if (sourceIsJapanese && targetIsHtml && !targetIsJapanese && !hrefIsAbsoluteUrl) {
      failures.push(`${file}: Japanese content link leaves the Japanese locale: ${href}`);
    }

    const fragment = decodeFragment(targetUrl.hash);
    if (fragment && targetIsHtml) {
      checkedFragments += 1;
      if (!idsByFile.get(targetFile)?.has(fragment)) {
        failures.push(`${file}: missing fragment target ${href}`);
      }
    }
  }
}

assert.equal(failures.length, 0, `broken internal links:\n${failures.join('\n')}`);
console.log(`Checked ${checkedLinks} internal links and ${checkedFragments} fragments in ${htmlFiles.length} HTML files.`);
