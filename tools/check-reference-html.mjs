import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import manual from '../api/targets/manual.json' with { type: 'json' };
import { tasksFor } from '../tasks/catalog.mjs';
import { resolveContractGroups } from '../src/lib/reference-contracts.mjs';

const evidence = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const inventory = JSON.parse(await fs.readFile(`api/snapshots/${evidence.version}/package-exports.generated.json`, 'utf8'));
const classification = JSON.parse(await fs.readFile(`api/snapshots/${evidence.version}/public-api.json`, 'utf8'));
const contracts = JSON.parse(await fs.readFile(`api/reference/${evidence.version}/contracts.json`, 'utf8'));
const groups = resolveContractGroups(contracts, inventory, classification);

function countId(html, id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return [...html.matchAll(new RegExp(`\\bid="${escaped}"`, 'g'))].length;
}

for (const locale of ['en', 'ja']) {
  const root = path.join('dist', locale === 'ja' ? 'ja' : '');
  const directory = await fs.readFile(path.join(root, 'guides/index.html'), 'utf8');
  for (const task of tasksFor(manual.releaseVersion)) {
    const count = directory.split(`href="../${task.href}"`).length - 1;
    assert.equal(count, task.inputs.length + task.topics.length, `${locale}: missing directory entry for ${task.id}`);
    const html = await fs.readFile(path.join(root, task.page, 'index.html'), 'utf8');
    assert.equal(countId(html, task.href.split('#')[1]), 1, `${locale}: missing or duplicate anchor for ${task.id}`);
    assert.ok(html.includes(task.example), `${locale}: missing rendered example ${task.example}`);
  }
  for (const page of new Set(groups.map((group) => group.page))) {
    const file = path.join('dist', locale === 'ja' ? 'ja' : '', page, 'index.html');
    const html = await fs.readFile(file, 'utf8');
    const pageGroups = groups.filter((group) => group.page === page);
    for (const task of tasksFor(evidence.version)) {
      if (task.page.startsWith('reference/')) continue;
      if (pageGroups.some(group => group.api.some(entry => task.primary.includes(entry.id)))) {
        assert.ok(html.includes(`href="../../${task.href}"`), `${file}: missing link to ${task.id}`);
      }
    }
    for (const group of pageGroups) {
      for (const id of [group.anchor, ...group.api.map((entry) => entry.id), ...group.results.map((result) => result.id)]) {
        assert.equal(countId(html, id), 1, `${file}: expected exactly one built anchor for ${id}`);
      }
      if (group.example) {
        assert.ok(html.includes(group.example), `${file}: missing rendered example ${group.example}`);
      }
    }
  }
}

console.log(`Verified semantic anchors and examples in ${new Set(groups.map((group) => group.page)).size * 2} built reference pages.`);
