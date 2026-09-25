import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const draftRoute = 'dist/drafts/3.2-traceable/index.html';
const exists = await fs.access(draftRoute).then(() => true, () => false);
assert.equal(exists, false, `${draftRoute} must not exist in a production build`);

const manifest = await fs.readFile('dist/index.html', 'utf8');
assert.ok(!manifest.includes('Traceable API planning'), 'draft title leaked into production home page');

const pagefindEntry = await fs.readFile('dist/pagefind/pagefind-entry.json', 'utf8');
assert.ok(!pagefindEntry.includes('3.2-next'), 'draft target leaked into the production search manifest');

console.log('Production build excludes the traceable draft route.');
