import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { contentEntries } from './content-files.mjs';

const manual = JSON.parse(await fs.readFile('api/targets/manual.json', 'utf8'));
const evidence = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const inventory = JSON.parse(await fs.readFile(`api/snapshots/${evidence.version}/package-exports.generated.json`, 'utf8'));
const contract = JSON.parse(await fs.readFile(`api/snapshots/${evidence.version}/public-api.json`, 'utf8'));
const referenceContracts = JSON.parse(await fs.readFile(`api/reference/${evidence.version}/contracts.json`, 'utf8'));
const sourceManifest = JSON.parse(await fs.readFile(`sources/${evidence.version}/manifest.json`, 'utf8'));
const expected32 = JSON.parse(await fs.readFile('api/expected/3.2.0.json', 'utf8'));
const entries = await contentEntries();

const validApiIds = new Set();
const expected32ApiIds = new Set(expected32.apiEntries.map((entry) => entry.id));
const validSourceSections = new Set(sourceManifest.sections.map((section) => section.id));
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
for (const shape of contract.resultShapes) validApiIds.add(shape.id);

for (const entry of entries) {
  assert.ok(['manual', 'next'].includes(entry.data.target), `${entry.file}: invalid target`);
  if (entry.data.target === 'manual') {
    assert.equal(entry.data.apiVersion, manual.manualVersion, `${entry.file}: manual apiVersion differs from target`);
    assert.notEqual(entry.data.draft, true, `${entry.file}: manual pages must remain in preview builds`);
  } else {
    assert.equal(entry.data.draft, true, `${entry.file}: non-manual content must remain draft`);
  }
  for (const id of entry.data.apiEntries ?? []) {
    const valid = validApiIds.has(id)
      || (manual.status === 'preview' && entry.data.target === 'manual' && expected32ApiIds.has(id));
    assert.ok(valid, `${entry.file}: unknown API entry ${id}`);
  }
  for (const id of entry.data.sourceSections ?? []) {
    assert.ok(validSourceSections.has(id), `${entry.file}: unknown source section ${id}`);
  }
  if (entry.data.contentType === 'concept') {
    assert.ok(!entry.source.includes('<Code') && !entry.embeddedExamples.length, `${entry.file}: executable examples belong in guides, not concepts`);
    assert.ok(!entry.source.includes('examples/'), `${entry.file}: example source belongs in guides, not concepts`);
  }
}

const requiredSlugs = [
  '', 'start-here', 'start-here/installation', 'start-here/quick-start',
  'start-here/api-surfaces', 'start-here/browser', 'concepts', 'concepts/time',
  'concepts/frames-centers', 'concepts/units-state', 'concepts/models-corrections',
  'concepts/accuracy-provenance', 'concepts/composition', 'guides',
  'guides/time', 'guides/frames', 'guides/geodesy', 'guides/earth-sun-epv00', 'guides/positions',
  'guides/observers', 'guides/kepler', 'guides/two-body', 'guides/sampled-orbits', 'guides/sgp4',
  'guides/events', 'guides/full-vsop87a', 'guides/errors-reproducibility', 'reference',
  'reference/package-root', 'reference/compatibility', 'reference/time',
  'reference/frames', 'reference/geodesy', 'reference/vocab', 'reference/kepler',
  'reference/sampled-orbits', 'reference/earth-epv00', 'reference/observer', 'reference/events',
  'reference/sgp4', 'reference/vsop87a', 'migration',
  'migration/v3-1-to-v3-2', 'migration/v2-4-1-to-v3-1', 'migration/v3-0-to-v3-1', 'development',
  'development/version', 'development/environments',
  'development/numerical-sources', 'development/fixtures',
  'development/package-architecture', 'development/contributing'
];
for (const locale of ['en', 'ja']) {
  const slugs = new Set(entries.filter((entry) => entry.locale === locale && entry.data.target === 'manual').map((entry) => entry.slug));
  for (const slug of requiredSlugs) assert.ok(slugs.has(slug), `${locale}: missing manual route '${slug}'`);
}

for (const section of sourceManifest.sections) {
  for (const locale of ['en', 'ja']) {
    const page = entries.find((entry) => entry.locale === locale && entry.slug === section.canonicalRoute);
    assert.ok(page, `${locale}: missing canonical route for ${section.id}: ${section.canonicalRoute}`);
    assert.ok(
      (page.data.sourceSections ?? []).includes(section.id),
      `${page.file}: canonical page does not declare source section ${section.id}`
    );
  }
}

const englishByPage = new Map(entries.filter((entry) => entry.locale === 'en').map((entry) => [entry.slug, entry]));
for (const module of contract.modules) {
  const page = englishByPage.get(module.documentation.page);
  assert.ok(page, `contract documentation page does not exist: ${module.documentation.page}`);
  assert.equal(page.data.contentType, 'reference', `${page.file}: module mapping must target reference content`);
  assert.ok(page.source.includes('<ApiInventory'), `${page.file}: missing generated-fact inventory view`);
  assert.ok(page.source.includes(`'${module.subpath}'`), `${page.file}: does not render ${module.subpath}`);
}

const referencePages = new Set(referenceContracts.groups.map((group) => group.page));
for (const pageSlug of referencePages) {
  for (const locale of ['en', 'ja']) {
    const page = entries.find((entry) => entry.locale === locale && entry.slug === pageSlug);
    assert.ok(page, `${locale}: missing semantic reference page ${pageSlug}`);
    assert.ok(
      page.source.includes(`<ApiContracts page="${pageSlug}" />`),
      `${page.file}: missing semantic contract renderer for ${pageSlug}`
    );
  }
}

console.log(`Content contract checked: ${entries.length} files, ${requiredSlugs.length} orb.js ${manual.manualVersion} manual routes per locale, ${validApiIds.size} evidence API/result IDs, ${referencePages.size} semantic reference pages, and ${validSourceSections.size} migrated source sections.`);
