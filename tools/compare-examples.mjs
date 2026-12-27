import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import evidence from '../api/targets/evidence.json' with { type: 'json' };
import manual from '../api/targets/manual.json' with { type: 'json' };
import { tasksFor } from '../tasks/catalog.mjs';

const directory = process.argv[2];
assert.ok(directory, 'Pass the directory of a trusted, unpacked orb.js package');
const candidate = fs.realpathSync(directory);
const manifest = dir => JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
const pkg = manifest(candidate);
assert.equal(pkg.name, evidence.package);
assert.equal(manifest(path.join('node_modules', evidence.package)).version, evidence.version);
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'orb-docs-'));
let failed = 0;
let changed = 0;

function run(cwd, file) {
  const result = spawnSync(process.execPath, [file], { cwd, encoding: 'utf8', timeout: 30000 });
  if (result.status !== 0) {
    failed++;
    console.error(`FAIL ${file} (${cwd})`, result.error ?? result.stderr);
    return null;
  }
  return result.stdout;
}

try {
  const target = path.join(temp, 'node_modules', evidence.package);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(candidate, target, { recursive: true });
  fs.cpSync('examples', path.join(temp, 'examples'), { recursive: true });
  const baseline = tasksFor(evidence.version);
  console.log(`Comparing ${baseline.length} examples on ${evidence.version} and ${pkg.version} (Node ${process.version})`);
  for (const { example } of baseline) {
    const before = run(process.cwd(), example);
    const after = run(temp, example);
    if (before !== null && after !== null && before !== after) {
      changed++;
      console.log(`Changed stdout: ${example}`);
      if (process.argv.includes('--verbose')) console.log({ before, after });
    }
  }
  const targetVersion = manual.releaseVersion;
  if ((pkg.version === targetVersion || pkg.version.startsWith(targetVersion + '-')) &&
      pkg.version !== evidence.version) {
    const staged = tasksFor(targetVersion).filter(t => t.example.startsWith(`examples/${targetVersion}/`));
    console.log(`Running ${staged.length} staged examples on ${pkg.version}`);
    for (const { example } of staged) run(temp, example);
  }
  console.log(`${changed} output differences to review, ${failed} failed runs.`);
  if (failed) process.exitCode = 1;
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
