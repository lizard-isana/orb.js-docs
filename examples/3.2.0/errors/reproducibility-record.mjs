import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import {
  earthEpv00,
  EPV00_PROVENANCE
} from '@lizard-isana/orb/models/earth-epv00';
import { AstroInstant } from '@lizard-isana/orb/time';

const require = createRequire(import.meta.url);
const { name, version } = require('@lizard-isana/orb/package.json');
const instant = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const state = earthEpv00.state(instant);

const record = {
  software: { package: name, version },
  input: { utc: instant.toISOString() },
  calculation: {
    api: 'earthEpv00.state',
    evaluationTimeScale: 'tt',
    frame: state.frame,
    center: state.center,
    positionUnit: 'km',
    velocityUnit: 'km/s',
    corrections: []
  },
  provenance: EPV00_PROVENANCE,
  result: {
    r: Array.from(state.r),
    v: Array.from(state.v)
  },
  comparisonTolerance: {
    positionKm: 1e-6,
    velocityKmPerSecond: 1e-12,
    purpose: 'same-input numerical regression, not physical accuracy'
  }
};

assert.ok(record.result.r.every(Number.isFinite));
assert.ok(record.result.v.every(Number.isFinite));
console.log(JSON.stringify(record, null, 2));
