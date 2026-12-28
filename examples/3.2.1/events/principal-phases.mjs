import assert from 'node:assert/strict';
import * as Orb from '@lizard-isana/orb';
import { principalPhases } from '@lizard-isana/orb/events';
import { adaptLegacyMoon } from '@lizard-isana/orb/frames';
import { sunEpv00 } from '@lizard-isana/orb/models/earth-epv00';
import { AstroInstant } from '@lizard-isana/orb/time';

const moon = adaptLegacyMoon(new Orb.Luna());
const phases = principalPhases(
  moon,
  sunEpv00,
  AstroInstant.fromISO('2026-07-01T00:00:00Z'),
  AstroInstant.fromISO('2026-08-01T00:00:00Z')
);

assert.deepEqual(
  phases.map(({ phase }) => phase),
  ['last-quarter', 'new', 'first-quarter', 'full']
);
assert.ok(phases.every(({ residual }) => Math.abs(residual) < 1e-6));

console.log(phases.map(({ phase, instant }) => ({
  phase,
  utc: instant.toISOString()
})));
