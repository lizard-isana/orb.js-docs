import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const target = JSON.parse(await fs.readFile('api/targets/stable.json', 'utf8'));
const provenance = JSON.parse(await fs.readFile('api/snapshots/3.1.1/provenance.json', 'utf8'));
const project = JSON.parse(await fs.readFile('package.json', 'utf8'));
const lock = JSON.parse(await fs.readFile('package-lock.json', 'utf8'));
const installed = JSON.parse(await fs.readFile('node_modules/@lizard-isana/orb/package.json', 'utf8'));

assert.equal(target.package, provenance.package.name);
assert.equal(target.version, provenance.package.version);
assert.equal(project.dependencies[target.package], target.version, 'package.json must pin the exact orb version');
assert.equal(lock.packages[''].dependencies[target.package], target.version, 'lockfile root dependency differs');

const lockEntry = lock.packages[`node_modules/${target.package}`];
assert.ok(lockEntry, 'orb package missing from lockfile');
assert.equal(lockEntry.version, target.version);
assert.equal(lockEntry.integrity, provenance.package.integrity);
assert.equal(lockEntry.resolved, provenance.package.tarball);
assert.equal(installed.version, target.version, 'installed orb version differs from stable target');
assert.match(provenance.source.commit, /^[0-9a-f]{40}$/);
assert.equal(provenance.source.tag, `v${target.version}`);
assert.equal(provenance.inventory.input, 'installed npm artifact');

console.log(`Provenance matches installed ${target.package}@${target.version}.`);
