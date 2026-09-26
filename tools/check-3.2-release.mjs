import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import { contentEntries } from './content-files.mjs';

const VERSION = '3.2.0';
const localRequire = createRequire(import.meta.url);
const installed = localRequire('@lizard-isana/orb/package.json');
const manual = JSON.parse(await fs.readFile('api/targets/manual.json', 'utf8'));
const evidence = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const expected = JSON.parse(await fs.readFile(`api/expected/${VERSION}.json`, 'utf8'));
const entries = await contentEntries();
const pages = entries.filter((entry) => entry.slug === 'guides/two-body');
const examplePath = `examples/${VERSION}/kepler/propagate-two-body.mjs`;
const example = await fs.readFile(examplePath, 'utf8');

assert.equal(expected.package, '@lizard-isana/orb');
assert.equal(expected.version, VERSION);
assert.equal(manual.manualVersion, '3.2');
assert.equal(manual.releaseVersion, VERSION);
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
  assert.equal(page.data.target, 'manual', `${page.file}: two-body guide must belong to the 3.2 manual`);
  assert.equal(page.data.apiVersion, manual.manualVersion, `${page.file}: manual version mismatch`);
  assert.notEqual(page.data.draft, true, `${page.file}: manual page must remain in production-equivalent preview builds`);
}

for (const localePrefix of ['', 'ja/']) {
  await fs.access(`dist/${localePrefix}guides/two-body/index.html`);
}

if (manual.status === 'preview') {
  assert.equal(manual.publishable, false, 'preview manual must not be publishable');
  assert.equal(installed.version, evidence.version, 'installed package must match the evidence baseline');
  if (process.argv.includes('--require-publishable')) {
    assert.fail(`orb.js ${manual.manualVersion} manual is still a non-publishable preview verified against ${evidence.version}`);
  }
  console.log(`orb.js ${manual.manualVersion} preview includes the two-body guide; runtime evidence remains ${evidence.version}.`);
  process.exit(0);
}

assert.equal(manual.status, 'stable');
assert.equal(manual.publishable, true, 'stable manual must be marked publishable');
assert.equal(evidence.version, VERSION, `release evidence must be ${VERSION}`);
assert.equal(installed.version, VERSION, `installed orb.js must match release evidence ${VERSION}`);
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

console.log(`orb.js ${VERSION} two-body guide, exports, alias identity, inventory, and production routes are release-consistent.`);
