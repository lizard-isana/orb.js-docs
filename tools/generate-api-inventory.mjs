import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const evidence = JSON.parse(await fs.readFile(new URL('../api/targets/evidence.json', import.meta.url), 'utf8'));
const PACKAGE_NAME = '@lizard-isana/orb';
const EXPECTED_VERSION = evidence.version;
const OUTPUT = `api/snapshots/${EXPECTED_VERSION}/package-exports.generated.json`;
const require = createRequire(import.meta.url);
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageJsonPath = require.resolve(`${PACKAGE_NAME}/package.json`);
const packageRoot = path.dirname(packageJsonPath);

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
const toPosix = (value) => value.split(path.sep).join('/');

async function listFiles(directory) {
  const result = [];
  async function visit(current) {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) await visit(absolute);
      else if (entry.isFile()) result.push(toPosix(path.relative(packageRoot, absolute)));
    }
  }
  await visit(path.join(packageRoot, directory));
  return result;
}

function maskStringsAndComments(source) {
  let result = '';
  let state = 'code';
  let quote = '';
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];
    if (state === 'line-comment') {
      if (char === '\n') { state = 'code'; result += '\n'; } else result += ' ';
    } else if (state === 'block-comment') {
      if (char === '*' && next === '/') { result += '  '; index += 1; state = 'code'; }
      else result += char === '\n' ? '\n' : ' ';
    } else if (state === 'string') {
      if (char === '\\') { result += '  '; index += 1; }
      else if (char === quote) { result += ' '; state = 'code'; }
      else result += char === '\n' ? '\n' : ' ';
    } else if (char === '/' && next === '/') {
      result += '  '; index += 1; state = 'line-comment';
    } else if (char === '/' && next === '*') {
      result += '  '; index += 1; state = 'block-comment';
    } else if (char === '"' || char === "'" || char === '`') {
      quote = char; result += ' '; state = 'string';
    } else result += char;
  }
  return result;
}

function matchingBrace(source, open) {
  let depth = 0;
  for (let index = open; index < source.length; index += 1) {
    if (source[index] === '{') depth += 1;
    else if (source[index] === '}') {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  throw new Error('unclosed class body');
}

async function sourceClassFacts() {
  const files = (await listFiles('src')).filter((file) => file.endsWith('.js'));
  const classes = [];
  for (const file of files) {
    const source = await fs.readFile(path.join(packageRoot, file), 'utf8');
    const masked = maskStringsAndComments(source);
    for (const match of masked.matchAll(/export\s+class\s+([A-Za-z_$][\w$]*)[^\{]*\{/g)) {
      const name = match[1];
      const open = match.index + match[0].lastIndexOf('{');
      const close = matchingBrace(masked, open);
      const body = source.slice(open + 1, close);
      const members = [];
      for (const line of body.split('\n')) {
        const member = line.match(/^\s{2}(static\s+)?([A-Za-z_$][\w$]*)\s*(?:=|\()/);
        if (member && member[2] !== 'constructor') {
          members.push({ name: member[2], kind: member[1] ? 'static-method' : 'method' });
        }
      }
      const properties = [...body.matchAll(/\bthis\.([A-Za-z_$][\w$]*)\s*=/g)]
        .map((entry) => entry[1])
        .filter((property) => !members.some((member) => member.name === property));
      classes.push({
        name,
        source: file,
        members: [...new Map(members.map((member) => [member.name, member])).values()].sort((a, b) => a.name.localeCompare(b.name)),
        properties: [...new Set(properties)].sort()
      });
    }
  }
  return classes.sort((a, b) => a.name.localeCompare(b.name) || a.source.localeCompare(b.source));
}

function valueFacts(name, value) {
  const type = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
  const facts = { name, type };
  if (type === 'function') {
    facts.functionName = value.name || null;
    facts.staticProperties = Object.getOwnPropertyNames(value)
      .filter((key) => !['arguments', 'caller', 'length', 'name', 'prototype'].includes(key))
      .sort();
    facts.prototypeProperties = value.prototype
      ? Object.getOwnPropertyNames(value.prototype).filter((key) => key !== 'constructor').sort()
      : [];
  } else if (type === 'object' && value) {
    facts.properties = Object.keys(value).sort();
  }
  return facts;
}

async function moduleFacts(subpath, specifier, category) {
  const namespace = await import(specifier);
  return {
    subpath,
    specifier,
    category,
    exports: Object.keys(namespace).sort().map((name) => valueFacts(name, namespace[name]))
  };
}

async function umdFacts() {
  const file = 'dist/orb.js';
  const code = await fs.readFile(path.join(packageRoot, file), 'utf8');
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  sandbox.window = sandbox;
  vm.runInNewContext(code, sandbox, { filename: file });
  assert.equal(typeof sandbox.Orb, 'object', 'dist/orb.js did not create global Orb');
  return {
    file,
    global: 'Orb',
    exports: Object.keys(sandbox.Orb).sort().map((name) => valueFacts(name, sandbox.Orb[name]))
  };
}

async function generate() {
  const packageJson = JSON.parse(await fs.readFile(packageJsonPath, 'utf8'));
  assert.equal(packageJson.name, PACKAGE_NAME);
  assert.equal(packageJson.version, EXPECTED_VERSION);

  const explicit = Object.keys(packageJson.exports)
    .filter((key) => !key.includes('*') && key !== './package.json')
    .map((subpath) => ({
      subpath,
      specifier: subpath === '.' ? PACKAGE_NAME : `${PACKAGE_NAME}/${subpath.slice(2)}`,
      category: subpath === '.' ? 'compatible-root' : 'structured-subpath'
    }));

  const vsopFiles = (await listFiles('src/vsop87a'))
    .filter((file) => file.endsWith('.js') && !file.endsWith('/package.json'));
  const vsopModules = vsopFiles.map((file) => {
    const body = path.basename(file, '.js');
    return {
      subpath: `./vsop87a/${body}`,
      specifier: `${PACKAGE_NAME}/vsop87a/${body}`,
      category: 'wildcard-module'
    };
  });

  const modules = [];
  for (const entry of [...explicit, ...vsopModules]) {
    modules.push(await moduleFacts(entry.subpath, entry.specifier, entry.category));
  }

  return {
    $schema: '../../schemas/package-exports.schema.json',
    schemaVersion: 1,
    package: { name: packageJson.name, version: packageJson.version },
    packageEntries: Object.entries(packageJson.exports)
      .map(([subpath, target]) => ({ subpath, target }))
      .sort((a, b) => a.subpath.localeCompare(b.subpath)),
    modules: modules.sort((a, b) => a.subpath.localeCompare(b.subpath)),
    escapeHatches: [
      { pattern: './dist/*', files: await listFiles('dist') },
      { pattern: './src/*', files: await listFiles('src') },
      { pattern: './package.json', files: ['package.json'] }
    ],
    sourceClasses: await sourceClassFacts(),
    umd: await umdFacts()
  };
}

const inventory = await generate();
const outputPath = path.join(projectRoot, OUTPUT);
const rendered = json(inventory);

if (process.argv.includes('--check')) {
  const current = await fs.readFile(outputPath, 'utf8').catch(() => '');
  assert.equal(current, rendered, `${OUTPUT} is stale; run npm run inventory`);
  console.log(`Inventory is current: ${OUTPUT}`);
} else {
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, rendered);
  console.log(`Wrote ${OUTPUT}`);
}
