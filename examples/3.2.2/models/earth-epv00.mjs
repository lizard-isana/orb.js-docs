import assert from 'node:assert/strict';
import { AstroInstant } from '@lizard-isana/orb/time';
import {
  earthEpv00,
  sunEpv00
} from '@lizard-isana/orb/models/earth-epv00';

const instant = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const earth = earthEpv00.state(instant);
const sun = sunEpv00.state(instant);

assert.equal(earth.frame, 'equatorial-j2000');
assert.equal(earth.center, 'sun');
assert.equal(sun.frame, 'equatorial-j2000');
assert.equal(sun.center, 'earth');
assert.ok([...earth.r, ...earth.v, ...sun.r, ...sun.v].every(Number.isFinite));

console.log({ earth, sun });
