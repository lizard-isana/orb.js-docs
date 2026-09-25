import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { load } from 'js-yaml';

export const DOCS_ROOT = 'src/content/docs';

export async function contentEntries() {
  const files = [];
  async function visit(current) {
    for (const entry of await fs.readdir(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) await visit(absolute);
      else if (/\.mdx?$/.test(entry.name)) files.push(absolute);
    }
  }
  await visit(DOCS_ROOT);

  return Promise.all(files.sort().map(async (file) => {
    const source = await fs.readFile(file, 'utf8');
    const match = source.match(/^---\n([\s\S]*?)\n---/);
    assert.ok(match, `${file}: content file is missing frontmatter`);
    const data = load(match[1]);
    assert.ok(data && typeof data === 'object' && !Array.isArray(data), `${file}: invalid frontmatter`);
    const relative = file.slice(`${DOCS_ROOT}/`.length);
    const locale = relative.startsWith('ja/') ? 'ja' : 'en';
    const localized = locale === 'ja' ? relative.slice(3) : relative;
    const slug = localized.replace(/\.(md|mdx)$/, '').replace(/(^|\/)index$/, '').replace(/\/$/, '');
    return { file, source, data, locale, localized, slug };
  }));
}
