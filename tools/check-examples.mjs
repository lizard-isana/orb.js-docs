import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { contentEntries } from './content-files.mjs';

const localRequire = createRequire(import.meta.url);
const installedVersion = localRequire('@lizard-isana/orb/package.json').version;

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
const manual = JSON.parse(await fs.readFile('api/targets/manual.json', 'utf8'));
const evidence = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const contracts = JSON.parse(await fs.readFile(`api/reference/${evidence.version}/contracts.json`, 'utf8'));
let executed = 0;
let pending = 0;
let archived = 0;
assert.equal(installedVersion, evidence.version, 'Install the pinned evidence package before testing examples');

for (const file of files) {
  const reference = file.replaceAll(path.sep, '/');
  const [exampleVersion] = path.relative('examples', file).split(path.sep);
  assert.match(exampleVersion, /^\d+\.\d+\.\d+$/, `${file}: example directory must be an exact version`);
  if (exampleVersion !== evidence.version && exampleVersion !== manual.releaseVersion) {
    const older = exampleVersion.split('.').reduce((order, part, i) =>
      order || Number(part) - Number(evidence.version.split('.')[i]), 0);
    assert.ok(older < 0, `${file}: unrecognized future example target`);
    await fs.access(`api/snapshots/${exampleVersion}/provenance.json`);
    assert.ok(!content.some(entry => entry.embeddedExamples.includes(reference)),
      `${reference}: archived example embedded in current content`);
    archived++;
    continue;
  }
  const manualReference = exampleVersion === evidence.version && manual.releaseVersion !== evidence.version
    ? reference.replace(`examples/${evidence.version}/`, `examples/${manual.releaseVersion}/`)
    : null;
  const manualCopy = manualReference
    ? await fs.readFile(manualReference, 'utf8').catch(() => null)
    : null;
  if (manualCopy !== null) {
    assert.equal(
      manualCopy,
      await fs.readFile(file, 'utf8'),
      `${manualReference}: staged manual copy differs from evidence example ${file}`
    );
  }
  for (const locale of ['en', 'ja']) {
    const semanticPages = contracts.groups
      .filter((group) => group.example === reference)
      .map((group) => group.page);
    assert.ok(
      content.some((entry) => entry.locale === locale && (
        entry.embeddedExamples.includes(reference)
        || (manualCopy !== null && entry.embeddedExamples.includes(manualReference))
        || semanticPages.some((page) => entry.slug === page && entry.source.includes('<ApiContracts'))
      )),
      `${file} is not embedded in ${locale} content`
    );
  }

  if (exampleVersion === installedVersion) {
    const result = spawnSync(process.execPath, [file], { encoding: 'utf8' });
    assert.equal(result.status, 0, `${file} failed:\n${result.stdout}${result.stderr}`);
    process.stdout.write(`ok ${file}\n`);
    executed += 1;
  } else {
    process.stdout.write(`pending ${file} (installed orb.js is ${installedVersion})\n`);
    pending += 1;
  }
}

assert.ok(executed > 0, `no examples match installed orb.js ${installedVersion}`);
console.log(`Executed ${executed} example(s) for orb.js ${installedVersion}; ${pending} future-version example(s) remain pending. ${archived} historical examples archived. Every active example is embedded directly or through a semantic contract in English and Japanese content.`);
