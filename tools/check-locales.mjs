import assert from 'node:assert/strict';
import { contentEntries } from './content-files.mjs';

const entries = await contentEntries();
const english = entries.filter((entry) => entry.locale === 'en');
const japanese = entries.filter((entry) => entry.locale === 'ja');
const englishByPath = new Map(english.map((entry) => [entry.localized, entry]));
const japaneseByPath = new Map(japanese.map((entry) => [entry.localized, entry]));

for (const entry of english) {
  const counterpart = japaneseByPath.get(entry.localized);
  if (!counterpart) {
    assert.equal(entry.data.translationStatus, 'fallback', `${entry.file}: missing Japanese counterpart without translationStatus: fallback`);
    continue;
  }
  assert.notEqual(counterpart.data.translationStatus, 'fallback', `${counterpart.file}: an authored translation cannot declare fallback`);
  for (const field of ['target', 'apiVersion', 'contentType']) {
    assert.equal(counterpart.data[field], entry.data[field], `${counterpart.file}: ${field} differs from English counterpart`);
  }
  assert.deepEqual(
    [...(counterpart.data.apiEntries ?? [])].sort(),
    [...(entry.data.apiEntries ?? [])].sort(),
    `${counterpart.file}: apiEntries differ from English counterpart`
  );
  assert.deepEqual(
    [...(counterpart.data.sourceSections ?? [])].sort(),
    [...(entry.data.sourceSections ?? [])].sort(),
    `${counterpart.file}: sourceSections differ from English counterpart`
  );
}

for (const entry of japanese) {
  assert.ok(englishByPath.has(entry.localized), `Japanese page has no English topology counterpart: ${entry.localized}`);
}

console.log(`Locale topology and contract checked: ${english.length} English pages and ${japanese.length} Japanese pages.`);
