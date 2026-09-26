import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import { contentEntries } from './content-files.mjs';

const VERSION = '3.2.0';
const localRequire = createRequire(import.meta.url);
const installed = localRequire('@lizard-isana/orb/package.json');
const target = JSON.parse(await fs.readFile('api/targets/stable.json', 'utf8'));
const expected = JSON.parse(await fs.readFile(`api/expected/${VERSION}.json`, 'utf8'));
const entries = await contentEntries();
const pages = entries.filter((entry) => entry.slug === 'guides/two-body');
const examplePath = `examples/${VERSION}/kepler/propagate-two-body.mjs`;
const example = await fs.readFile(examplePath, 'utf8');

assert.equal(expected.package, '@lizard-isana/orb');
assert.equal(expected.version, VERSION);
const canonical = expected.apiEntries.find((entry) => entry.id === 'kepler.propagateTwoBody');
assert.ok(canonical, '3.2 expected API contract is missing propagateTwoBody');
assert.equal(canonical.export, 'propagateTwoBody');
assert.equal(canonical.compatibilityAlias, 'propagateKepler');
assert.equal(canonical.sameFunctionObject, true);
assert.deepEqual(pages.map((entry) => entry.locale).sort(), ['en', 'ja']);
assert.ok(example.includes('propagateTwoBody'), `${examplePath}: canonical function is missing`);
assert.ok(example.includes('propagateKepler !== propagateTwoBody'), `${examplePath}: alias identity assertion is missing`);
for (const page of pages) {
  assert.ok(page.source.includes(examplePath), `${page.file}: 3.2 example is not embedded`);
  assert.ok((page.data.apiEntries ?? []).includes('kepler.propagateTwoBody'), `${page.file}: canonical API entry is missing`);
}

if (target.version !== VERSION) {
  for (const page of pages) {
    assert.equal(page.data.target, 'next', `${page.file}: unreleased 3.2 content must target next`);
    assert.equal(page.data.apiVersion, '3.2-next', `${page.file}: unexpected prerelease API version`);
    assert.equal(page.data.draft, true, `${page.file}: unreleased 3.2 content must remain draft`);
  }
  for (const localePrefix of ['', 'ja/']) {
    const built = `dist/${localePrefix}guides/two-body/index.html`;
    const exists = await fs.access(built).then(() => true, () => false);
    assert.equal(exists, false, `${built} must not exist before the 3.2 release target is active`);
  }
  console.log(`orb.js ${VERSION} two-body guide is staged as a draft; installed package remains ${installed.version}.`);
  process.exit(0);
}

assert.equal(installed.version, VERSION, `installed orb.js must match stable target ${VERSION}`);
const module = await import('@lizard-isana/orb/kepler');
assert.equal(typeof module.propagateTwoBody, 'function', 'propagateTwoBody is not exported from /kepler');
assert.equal(module.propagateKepler, module.propagateTwoBody, 'propagateKepler must be the same function object');

const inventoryPath = `api/snapshots/${VERSION}/package-exports.generated.json`;
const inventory = JSON.parse(await fs.readFile(inventoryPath, 'utf8'));
const keplerModule = inventory.modules.find((entry) => entry.subpath === './kepler');
assert.ok(keplerModule, `${inventoryPath}: ./kepler module is missing`);
const exports = new Set(keplerModule.exports.map((entry) => entry.name));
assert.ok(exports.has('propagateTwoBody'), `${inventoryPath}: propagateTwoBody is missing`);
assert.ok(exports.has('propagateKepler'), `${inventoryPath}: compatibility alias is missing`);

for (const page of pages) {
  assert.equal(page.data.target, 'stable', `${page.file}: release page must be stable`);
  assert.equal(page.data.apiVersion, VERSION, `${page.file}: release page version mismatch`);
  assert.notEqual(page.data.draft, true, `${page.file}: release page must not be draft`);
}
for (const localePrefix of ['', 'ja/']) {
  await fs.access(`dist/${localePrefix}guides/two-body/index.html`);
}

console.log(`orb.js ${VERSION} two-body guide, exports, alias identity, inventory, and production routes are release-consistent.`);
