import assert from 'node:assert/strict';
import {
  FRAMES,
  UNITS,
  isFrame,
  isUnit,
  requireToken
} from '@lizard-isana/orb/vocab';

assert.ok(FRAMES.includes('equatorial-j2000'));
assert.ok(UNITS.includes('kilometer'));
assert.equal(isFrame('teme'), true);
assert.equal(isUnit('degree'), true);
assert.equal(requireToken('center', 'earth'), 'earth');

console.log({ frameCount: FRAMES.length, unitCount: UNITS.length });
