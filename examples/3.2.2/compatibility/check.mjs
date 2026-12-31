import assert from 'node:assert/strict';
import {
  BROWSER_BASELINE,
  checkCompatibility
} from '@lizard-isana/orb/compatibility';

const report = checkCompatibility();

assert.equal(report.baseline, BROWSER_BASELINE);
assert.equal(typeof report.supported, 'boolean');
assert.ok(Array.isArray(report.checked));
assert.ok(Array.isArray(report.missing));
assert.ok(Array.isArray(report.failed));

console.log(report);
