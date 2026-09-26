import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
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
  for (const page of new Set(groups.map((group) => group.page))) {
    const file = path.join('dist', locale === 'ja' ? 'ja' : '', page, 'index.html');
    const html = await fs.readFile(file, 'utf8');
    const pageGroups = groups.filter((group) => group.page === page);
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
