import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { apiIdentifiers, resultIdentifiers, resolveContractGroups } from '../src/lib/reference-contracts.mjs';

const evidence = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const inventory = JSON.parse(await fs.readFile(`api/snapshots/${evidence.version}/package-exports.generated.json`, 'utf8'));
const classification = JSON.parse(await fs.readFile(`api/snapshots/${evidence.version}/public-api.json`, 'utf8'));
const contracts = JSON.parse(await fs.readFile(`api/reference/${evidence.version}/contracts.json`, 'utf8'));

assert.equal(contracts.schemaVersion, 1);
assert.equal(contracts.package, classification.package);

const api = apiIdentifiers(inventory, classification);
const results = resultIdentifiers(classification);
const groups = resolveContractGroups(contracts, inventory, classification);
const seenApi = new Map();
const seenResults = new Map();
const anchors = new Set();
const pages = new Set();
const examplePages = new Set();

for (const documented of [...classification.modules, ...classification.memberGroups, ...classification.members]) {
  assert.equal(documented.documentation.status, 'complete', `${documented.namespace ?? documented.owner ?? documented.id}: semantic documentation is not complete`);
}

for (const group of groups) {
  assert.match(group.page, /^reference\//, `${group.anchor}: invalid page`);
  pages.add(group.page);
  if (group.example) {
    assert.ok(group.example.startsWith(`examples/${evidence.version}/`), `${group.anchor}: wrong example version`);
    await fs.access(group.example);
    examplePages.add(group.page);
  }
  assert.match(group.anchor, /^[a-z0-9][a-z0-9-]*$/, `${group.anchor}: invalid anchor`);
  assert.ok(!anchors.has(`${group.page}#${group.anchor}`), `${group.page}: duplicate anchor ${group.anchor}`);
  anchors.add(`${group.page}#${group.anchor}`);
  assert.ok(group.title?.en && group.title?.ja, `${group.anchor}: bilingual title required`);
  assert.ok(group.summary?.en && group.summary?.ja, `${group.anchor}: bilingual summary required`);
  assert.ok(Array.isArray(group.signature) && group.signature.length > 0, `${group.anchor}: signature required`);
  for (const entry of group.api) {
    assert.equal(entry.page, group.page, `${entry.id}: assigned to ${group.page}, expected ${entry.page}`);
    assert.ok(!seenApi.has(entry.id), `${entry.id}: assigned to both ${seenApi.get(entry.id)} and ${group.anchor}`);
    if (group.visibility === 'non-public') {
      assert.notEqual(entry.audience, 'public', `${entry.id}: public API placed in non-public group`);
      assert.ok(entry.reason, `${entry.id}: non-public API requires a classification reason`);
    } else {
      assert.equal(entry.audience, 'public', `${entry.id}: non-public API placed in public contract`);
    }
    seenApi.set(entry.id, group.anchor);
  }
  for (const result of group.results) {
    assert.equal(result.page, group.page, `${result.id}: result assigned to wrong page`);
    assert.ok(!seenResults.has(result.id), `${result.id}: duplicate result assignment`);
    seenResults.set(result.id, group.anchor);
  }
}

assert.deepEqual([...seenApi.keys()].sort(), api.map((entry) => entry.id).sort(), 'API semantic coverage is incomplete');
assert.deepEqual([...seenResults.keys()].sort(), results.map((entry) => entry.id).sort(), 'result-shape semantic coverage is incomplete');
assert.deepEqual(
  Object.keys(contracts.resultDescriptions).sort(),
  results.map((entry) => entry.id).sort(),
  'bilingual result descriptions are incomplete'
);
for (const [id, description] of Object.entries(contracts.resultDescriptions)) {
  assert.ok(description.en && description.ja, `${id}: bilingual result description required`);
}
assert.deepEqual([...examplePages].sort(), [...pages].sort(), 'every reference contract page requires an example');

console.log(`Semantic reference covers ${api.length} API IDs (${api.filter((entry) => entry.audience === 'public').length} public, ${api.filter((entry) => entry.audience !== 'public').length} non-public) and ${results.length} result shapes in ${groups.length} contract groups across ${pages.size} example-backed pages.`);
