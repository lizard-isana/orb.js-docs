import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const evidence = JSON.parse(await fs.readFile('api/targets/evidence.json', 'utf8'));
const evidenceVersion = evidence.version;
const pairs = [
  ['api/schemas/manual-target.schema.json', 'api/targets/manual.json'],
  ['api/schemas/target.schema.json', 'api/targets/evidence.json'],
  ['api/schemas/provenance.schema.json', `api/snapshots/${evidenceVersion}/provenance.json`],
  ['api/schemas/package-exports.schema.json', `api/snapshots/${evidenceVersion}/package-exports.generated.json`],
  ['api/schemas/public-api.schema.json', `api/snapshots/${evidenceVersion}/public-api.json`],
  ['api/schemas/reference-contracts.schema.json', `api/reference/${evidenceVersion}/contracts.json`],
  ['api/schemas/expected-api.schema.json', 'api/expected/3.2.0.json']
];

for (const [schemaPath, dataPath] of pairs) {
  const schema = JSON.parse(await fs.readFile(schemaPath, 'utf8'));
  const data = JSON.parse(await fs.readFile(dataPath, 'utf8'));
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.ok(validate(data), `${dataPath} failed ${schemaPath}:\n${JSON.stringify(validate.errors, null, 2)}`);
  console.log(`ok ${dataPath}`);
}
