import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

async function examples(directory) {
  const files = [];
  async function visit(current) {
    for (const entry of await fs.readdir(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) await visit(absolute);
      else if (entry.name.endsWith('.mjs')) files.push(absolute);
    }
  }
  await visit(directory);
  return files.sort();
}

const files = await examples('examples');
assert.ok(files.length > 0, 'no runnable examples found');

for (const file of files) {
  const result = spawnSync(process.execPath, [file], { encoding: 'utf8' });
  assert.equal(result.status, 0, `${file} failed:\n${result.stdout}${result.stderr}`);
  process.stdout.write(`ok ${file}\n`);
}

console.log(`Executed ${files.length} example(s).`);
