import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const docsRoot = 'src/content/docs';

async function markdownFiles(directory) {
  const files = [];
  async function visit(current) {
    for (const entry of await fs.readdir(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) await visit(absolute);
      else if (/\.mdx?$/.test(entry.name)) files.push(absolute);
    }
  }
  await visit(directory);
  return files.sort();
}

function frontmatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(match, 'content file is missing frontmatter');
  const status = match[1].match(/^translationStatus:\s*(\S+)\s*$/m)?.[1];
  return { translationStatus: status };
}

const files = await markdownFiles(docsRoot);
const english = files.filter((file) => !file.startsWith(`${docsRoot}/ja/`));
const japanese = new Set(files.filter((file) => file.startsWith(`${docsRoot}/ja/`)).map((file) => file.replace(`${docsRoot}/ja/`, '')));
const englishSlugs = new Set(english.map((file) => file.replace(`${docsRoot}/`, '')));

for (const file of english) {
  const slug = file.replace(`${docsRoot}/`, '');
  const meta = frontmatter(await fs.readFile(file, 'utf8'));
  if (!japanese.has(slug)) {
    assert.equal(meta.translationStatus, 'fallback', `${file}: missing Japanese counterpart without translationStatus: fallback`);
  }
}

for (const slug of japanese) {
  assert.ok(englishSlugs.has(slug), `Japanese page has no English topology counterpart: ${slug}`);
}

console.log(`Locale topology checked: ${english.length} English pages and ${japanese.size} Japanese pages.`);
