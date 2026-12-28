import assert from 'node:assert/strict';
import { AstroInstant } from '@lizard-isana/orb/time';
import { makeState, transform } from '@lizard-isana/orb/frames';

const instant = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const j2000 = makeState({
  t: instant,
  frame: 'equatorial-j2000',
  center: 'earth',
  r: [7000, 0, 0],
  v: [0, 7.5, 1]
});
const ofDate = transform(j2000, { frame: 'equatorial-of-date' });

assert.equal(ofDate.t, instant);
assert.equal(ofDate.frame, 'equatorial-of-date');
assert.equal(ofDate.center, 'earth');
assert.ok([...ofDate.r, ...ofDate.v].every(Number.isFinite));

console.log(ofDate);
