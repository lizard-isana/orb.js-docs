import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const entry = JSON.parse(await fs.readFile('dist/pagefind/pagefind-entry.json', 'utf8'));
assert.ok(entry.languages.en, 'Pagefind English index is missing');
assert.ok(entry.languages.ja, 'Pagefind Japanese index is missing');
assert.equal(entry.languages.en.page_count, entry.languages.ja.page_count, 'Pagefind locale page counts differ');
assert.ok(entry.languages.en.page_count >= 21, 'Pagefind did not index the complete D1 page shell');

const home = await fs.readFile('dist/index.html', 'utf8');
const version = await fs.readFile('dist/development/version/index.html', 'utf8');
assert.ok(home.includes('orb.js 3.1.1'), 'stable version is not visible in the site header');
assert.ok(version.includes('3681515d138661420295c2b005f702040515fe55'), 'version page is missing the source commit');
assert.ok(
  version.includes('https://github.com/lizard-isana/orb.js-docs/edit/main/src/content/docs/development/version.mdx'),
  'documentation edit link is missing or points at the wrong source path'
);

console.log(`Pagefind indexed ${entry.languages.en.page_count} pages for each locale; stable identity and edit links are present.`);
