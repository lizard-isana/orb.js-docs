import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const evidence = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const SNAPSHOT = `api/snapshots/${evidence.version}`;
const DOCUMENTATION_STATUSES = new Set(['indexed', 'planned', 'complete']);
const inventory = JSON.parse(await fs.readFile(`${SNAPSHOT}/package-exports.generated.json`, 'utf8'));
const contract = JSON.parse(await fs.readFile(`${SNAPSHOT}/public-api.json`, 'utf8'));

const allowed = {
  audience: new Set(contract.axes.audience),
  exposure: new Set(contract.axes.exposure),
  lifecycle: new Set(contract.axes.lifecycle)
};

function checkClassification(item, label) {
  for (const axis of Object.keys(allowed)) {
    assert.ok(allowed[axis].has(item[axis]), `${label}: invalid or missing ${axis}`);
  }
}

const observedEntries = new Map(inventory.packageEntries.map((entry) => [entry.subpath, entry]));
const classifiedEntries = new Map(contract.packageEntries.map((entry) => [entry.subpath, entry]));
assert.deepEqual([...classifiedEntries.keys()].sort(), [...observedEntries.keys()].sort(), 'package entry classification does not match installed exports');
for (const [subpath, entry] of classifiedEntries) {
  checkClassification(entry, `package entry ${subpath}`);
  assert.ok(entry.reason, `package entry ${subpath}: missing reason`);
}

const observedModules = new Map(inventory.modules.map((module) => [module.subpath, module]));
const classifiedModules = new Map(contract.modules.map((module) => [module.subpath, module]));
assert.deepEqual([...classifiedModules.keys()].sort(), [...observedModules.keys()].sort(), 'module classification does not match importable modules');

const ids = new Set();
let classifiedExports = 0;
for (const [subpath, module] of observedModules) {
  const rule = classifiedModules.get(subpath);
  checkClassification(rule, `module ${subpath}`);
  assert.equal(rule.includeExports, '*', `module ${subpath}: D0 requires all observed exports`);
  assert.ok(rule.namespace, `module ${subpath}: missing namespace`);
  assert.ok(DOCUMENTATION_STATUSES.has(rule.documentation?.status), `module ${subpath}: missing documentation status`);
  assert.ok(rule.documentation?.page, `module ${subpath}: missing documentation page`);
  const names = new Set(module.exports.map((entry) => entry.name));
  for (const name of names) {
    const id = `${rule.namespace}.${name}`;
    assert.ok(!ids.has(id), `duplicate API id ${id}`);
    ids.add(id);
    classifiedExports += 1;
  }
  for (const [alias, canonical] of Object.entries(rule.aliases ?? {})) {
    assert.ok(names.has(alias), `module ${subpath}: unknown alias ${alias}`);
    assert.ok(names.has(canonical), `module ${subpath}: alias ${alias} points to unknown ${canonical}`);
  }
}

const observedClasses = new Map(inventory.sourceClasses.map((entry) => [`${entry.source}:${entry.name}`, entry]));
const relevantClasses = new Map();
for (const module of inventory.modules) {
  for (const exported of module.exports) {
    if (exported.type !== 'function' || !exported.functionName) continue;
    for (const [key, sourceClass] of observedClasses) {
      if (sourceClass.name === exported.functionName && (sourceClass.members.length || sourceClass.properties.length)) {
        relevantClasses.set(key, sourceClass);
      }
    }
  }
}

const memberGroups = new Map(contract.memberGroups.map((group) => [`${group.source}:${group.sourceClass}`, group]));
assert.deepEqual([...memberGroups.keys()].sort(), [...relevantClasses.keys()].sort(), 'source class member classification is incomplete');

let classifiedMembers = 0;
for (const [key, sourceClass] of relevantClasses) {
  const group = memberGroups.get(key);
  checkClassification(group, `member group ${key}`);
  assert.equal(group.includeMethods, '*', `${key}: all observed methods must be classified`);
  assert.equal(group.includeProperties, '*', `${key}: all observed properties must be classified`);
  assert.ok(DOCUMENTATION_STATUSES.has(group.documentation?.status), `${key}: missing documentation status`);
  assert.ok(group.documentation?.page, `${key}: missing documentation page`);
  for (const member of [...sourceClass.members, ...sourceClass.properties.map((name) => ({ name, kind: 'property' }))]) {
    const override = group.overrides?.[member.name] ?? {};
    const classified = { ...group, ...override };
    checkClassification(classified, `member ${group.owner}#${member.name}`);
    if (classified.audience !== 'public') assert.ok(override.reason, `${group.owner}#${member.name}: non-public override needs a reason`);
    const separator = member.kind === 'static-method' ? '.' : '#';
    const id = `${group.owner}${separator}${member.name}`;
    assert.ok(!ids.has(id), `duplicate API id ${id}`);
    ids.add(id);
    classifiedMembers += 1;
  }
}

for (const member of contract.members) {
  checkClassification(member, `member ${member.id}`);
  assert.ok(!ids.has(member.id), `duplicate API id ${member.id}`);
  ids.add(member.id);
  assert.ok(DOCUMENTATION_STATUSES.has(member.documentation?.status), `member ${member.id}: missing documentation status`);
  assert.ok(member.documentation?.page, `member ${member.id}: missing documentation page`);
}

for (const shape of contract.resultShapes) {
  assert.ok(shape.id && shape.producer && shape.reason, 'invalid result shape');
  assert.ok(Array.isArray(shape.fields) && shape.fields.length > 0, `${shape.id}: missing fields`);
}

const rootNames = inventory.modules.find((module) => module.subpath === '.').exports.map((entry) => entry.name);
const umdNames = inventory.umd.exports.map((entry) => entry.name);
assert.deepEqual(umdNames, rootNames, 'UMD Orb global and ESM package root diverge');

console.log(`Classified ${classifiedEntries.size} package entries, ${classifiedModules.size} modules, ${classifiedExports} exports, ${classifiedMembers + contract.members.length} members, and ${contract.resultShapes.length} result shapes.`);
