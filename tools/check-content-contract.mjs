import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { contentEntries } from './content-files.mjs';

const target = JSON.parse(await fs.readFile('api/targets/stable.json', 'utf8'));
const inventory = JSON.parse(await fs.readFile('api/snapshots/3.1.1/package-exports.generated.json', 'utf8'));
const contract = JSON.parse(await fs.readFile('api/snapshots/3.1.1/public-api.json', 'utf8'));
const entries = await contentEntries();

const validApiIds = new Set();
for (const module of inventory.modules) {
  const rule = contract.modules.find((entry) => entry.subpath === module.subpath);
  assert.ok(rule, `missing contract rule for ${module.subpath}`);
  for (const exported of module.exports) validApiIds.add(`${rule.namespace}.${exported.name}`);
}
for (const group of contract.memberGroups) {
  const sourceClass = inventory.sourceClasses.find((entry) => entry.name === group.sourceClass && entry.source === group.source);
  assert.ok(sourceClass, `missing source class ${group.sourceClass}`);
  for (const member of sourceClass.members) {
    validApiIds.add(`${group.owner}${member.kind === 'static-method' ? '.' : '#'}${member.name}`);
  }
  for (const property of sourceClass.properties) validApiIds.add(`${group.owner}#${property}`);
}
for (const member of contract.members) validApiIds.add(member.id);

for (const entry of entries) {
  assert.ok(['stable', 'next'].includes(entry.data.target), `${entry.file}: invalid target`);
  if (entry.data.target === 'stable') {
    assert.equal(entry.data.apiVersion, target.version, `${entry.file}: stable apiVersion differs from target`);
  } else {
    assert.equal(entry.data.draft, true, `${entry.file}: next-version content must remain draft`);
  }
  for (const id of entry.data.apiEntries ?? []) {
    assert.ok(validApiIds.has(id), `${entry.file}: unknown API entry ${id}`);
  }
}

const requiredSlugs = [
  '', 'start-here', 'start-here/quick-start', 'concepts', 'guides', 'reference',
  'reference/package-root', 'reference/compatibility', 'reference/time',
  'reference/frames', 'reference/geodesy', 'reference/vocab', 'reference/kepler',
  'reference/earth-epv00', 'reference/observer', 'reference/events',
  'reference/sgp4', 'reference/vsop87a', 'migration', 'development',
  'development/version'
];
for (const locale of ['en', 'ja']) {
  const slugs = new Set(entries.filter((entry) => entry.locale === locale && entry.data.target === 'stable').map((entry) => entry.slug));
  for (const slug of requiredSlugs) assert.ok(slugs.has(slug), `${locale}: missing stable D1 route '${slug}'`);
}

const englishByPage = new Map(entries.filter((entry) => entry.locale === 'en').map((entry) => [entry.slug, entry]));
for (const module of contract.modules) {
  const page = englishByPage.get(module.documentation.page);
  assert.ok(page, `contract documentation page does not exist: ${module.documentation.page}`);
  assert.equal(page.data.contentType, 'reference', `${page.file}: module mapping must target reference content`);
  assert.ok(page.source.includes('<ApiInventory'), `${page.file}: missing generated-fact inventory view`);
  assert.ok(page.source.includes(`'${module.subpath}'`), `${page.file}: does not render ${module.subpath}`);
}

console.log(`Content contract checked: ${entries.length} files, ${requiredSlugs.length} stable routes per locale, and ${validApiIds.size} valid API IDs.`);
