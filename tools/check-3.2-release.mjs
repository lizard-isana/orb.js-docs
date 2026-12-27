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
  assert.ok(page.embeddedExamples.includes(examplePath), `${page.file}: 3.2 example is not embedded`);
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
const provenance = JSON.parse(await fs.readFile(`api/snapshots/${VERSION}/provenance.json`, 'utf8'));
assert.match(provenance.package.sha256, /^[a-f0-9]{64}$/);
for (const prefix of ['', 'ja/']) {
  const versionPage = await fs.readFile(`dist/${prefix}development/version/index.html`, 'utf8');
  assert.ok(versionPage.includes(provenance.package.sha256), 'rebuild the site with the current artifact');
  assert.ok(versionPage.includes(provenance.source.commit), 'wrong runtime source revision');
  const home = await fs.readFile(`dist/${prefix}index.html`, 'utf8');
  assert.ok(!home.includes(`orb.js ${manual.manualVersion} Preview`), 'stale preview build');
}
const Orb = localRequire(expected.package);
for (const Body of [Orb.Earth, Orb.Mars]) {
  const instance = new Body({ vsop87a: 'short' });
  const descriptor = Object.getOwnPropertyDescriptor(instance, 'vsop_target');
  assert.equal(typeof descriptor?.get, 'function', 'Missing dynamic VSOP coefficient getter');
  assert.equal(typeof descriptor?.set, 'function', 'Missing dynamic VSOP coefficient setter');
  assert.throws(() => new Body({ vsop87a: 'compact' }), /Unsupported VSOP87A precision/);
}
const circular = new Orb.Cartesian({
  epoch: 2451545, gm: 1, x: 1, y: 0, z: 0, xdot: 0, ydot: 1, zdot: 0
});
assert.equal(circular.longitude_of_ascending_node, 0);
assert.equal(circular.argument_of_periapsis, 0);
assert.equal(Orb.hasVSOP87A('Mars'), false);
assert.equal(Orb.hasVSOP87A('Mars', 'short'), true);
const inventoryPath = `api/snapshots/${VERSION}/package-exports.generated.json`;
const inventory = JSON.parse(await fs.readFile(inventoryPath, 'utf8'));
for (const entry of expected.apiEntries) {
  assert.equal(entry.status, 'verified', entry.id);
  const specifier = expected.package + entry.subpath.slice(1);
  const runtime = await import(specifier);
  const recorded = inventory.modules.find(item => item.subpath === entry.subpath);
  assert.ok(recorded, `${inventoryPath}: ${entry.subpath} is missing`);
  const names = new Set(recorded.exports.map(item => item.name));
  assert.ok(names.has(entry.export), `${inventoryPath}: missing ${entry.id}`);
  assert.equal(typeof runtime[entry.export], entry.kind, entry.id);
  if (entry.compatibilityAlias) {
    assert.ok(names.has(entry.compatibilityAlias), `${inventoryPath}: missing ${entry.compatibilityAlias}`);
    assert.equal(runtime[entry.compatibilityAlias], runtime[entry.export], entry.id);
  }
}

console.log(`orb.js ${VERSION} guide, exports, alias identity, inventory and production routes are release-consistent.`);
