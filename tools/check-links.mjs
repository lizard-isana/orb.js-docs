import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const outputRoot = 'dist';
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

const files = await filesUnder(outputRoot);
const available = new Set(files.map((file) => path.resolve(file)));
const missing = [];

for (const file of files.filter((entry) => entry.endsWith('.html'))) {
  const html = await fs.readFile(file, 'utf8');
  for (const match of html.matchAll(/\bhref=(?:"([^"]+)"|'([^']+)')/g)) {
    const href = match[1] ?? match[2];
    if (!href.startsWith(base)) continue;
    const pathname = decodeURIComponent(href.split(/[?#]/)[0].slice(base.length));
    const candidates = pathname === ''
      ? ['dist/index.html']
      : path.extname(pathname)
        ? [`dist/${pathname}`]
        : [`dist/${pathname}`, `dist/${pathname}/index.html`, `dist/${pathname}.html`];
    if (!candidates.some((candidate) => available.has(path.resolve(candidate)))) {
      missing.push(`${file}: ${href}`);
    }
  }
}

assert.deepEqual(missing, [], `broken internal links:\n${missing.join('\n')}`);
console.log(`Checked internal links in ${files.filter((file) => file.endsWith('.html')).length} HTML files.`);
