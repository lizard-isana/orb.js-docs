import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { contentEntries } from './content-files.mjs';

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
const content = await contentEntries();
const contracts = JSON.parse(await fs.readFile('api/reference/3.1.1/contracts.json', 'utf8'));

for (const file of files) {
  const result = spawnSync(process.execPath, [file], { encoding: 'utf8' });
  assert.equal(result.status, 0, `${file} failed:\n${result.stdout}${result.stderr}`);
  const reference = file.replaceAll(path.sep, '/');
  for (const locale of ['en', 'ja']) {
    const semanticPages = contracts.groups
      .filter((group) => group.example === reference)
      .map((group) => group.page);
    assert.ok(
      content.some((entry) => entry.locale === locale && (
        entry.source.includes(reference)
        || semanticPages.some((page) => entry.slug === page && entry.source.includes('<ApiContracts'))
      )),
      `${file} is not embedded in ${locale} content`
    );
  }
  process.stdout.write(`ok ${file}\n`);
}

console.log(`Executed ${files.length} example(s); each is embedded directly or through a semantic contract in English and Japanese content.`);
