import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const target = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const provenance = JSON.parse(await fs.readFile(`api/snapshots/${target.version}/provenance.json`, 'utf8'));
const project = JSON.parse(await fs.readFile('package.json', 'utf8'));
const lock = JSON.parse(await fs.readFile('package-lock.json', 'utf8'));
const installed = JSON.parse(await fs.readFile('node_modules/@lizard-isana/orb/package.json', 'utf8'));
const sourceManifest = JSON.parse(await fs.readFile(`sources/${target.version}/manifest.json`, 'utf8'));

assert.equal(target.package, provenance.package.name);
assert.equal(target.version, provenance.package.version);
assert.equal(project.dependencies[target.package], target.version, 'package.json must pin the exact orb version');
assert.equal(lock.packages[''].dependencies[target.package], target.version, 'lockfile root dependency differs');

const lockEntry = lock.packages[`node_modules/${target.package}`];
assert.ok(lockEntry, 'orb package missing from lockfile');
assert.equal(lockEntry.version, target.version);
assert.equal(lockEntry.integrity, provenance.package.integrity);
assert.equal(lockEntry.resolved, provenance.package.tarball);
assert.equal(installed.version, target.version, 'installed orb version differs from evidence target');
assert.match(provenance.source.commit, /^[0-9a-f]{40}$/);
assert.equal(provenance.source.tag, `v${target.version}`);
assert.equal(provenance.inventory.input, 'installed npm artifact');
assert.equal(sourceManifest.packageVersion, target.version, 'source manifest version differs from evidence target');
assert.equal(sourceManifest.sourceCommit, provenance.source.commit, 'source manifest commit differs from package provenance');

const sourcePaths = new Set();
for (const document of sourceManifest.documents) {
  assert.ok(!sourcePaths.has(document.path), `duplicate source document ${document.path}`);
  sourcePaths.add(document.path);
  assert.match(document.sha256, /^[0-9a-f]{64}$/, `${document.path}: invalid SHA-256`);
}
assert.deepEqual(
  [...sourcePaths].sort(),
  ['README.md', 'migration-v2-to-v3.1.en.md', 'migration-v2-to-v3.1.ja.md', 'usage.en.md', 'usage.ja.md'],
  'source manifest does not describe the complete D2 input set'
);

const sourceSectionIds = new Set();
for (const section of sourceManifest.sections) {
  assert.ok(!sourceSectionIds.has(section.id), `duplicate source section ${section.id}`);
  sourceSectionIds.add(section.id);
  assert.ok(section.heading, `${section.id}: missing source heading`);
  assert.ok(section.canonicalRoute, `${section.id}: missing canonical route`);
}

console.log(`Provenance matches installed evidence package ${target.package}@${target.version}; ${sourcePaths.size} D2 source documents and ${sourceSectionIds.size} section mappings are pinned.`);
