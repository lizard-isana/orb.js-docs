import assert from 'node:assert/strict';
import { findCrossings, findLocalMaxima } from '@lizard-isana/orb/events';
import { AstroInstant } from '@lizard-isana/orb/time';

const from = AstroInstant.fromISO('2026-01-01T00:00:00Z');
const to = from.addSeconds(10);
const elapsed = (instant) => instant.differenceSeconds(from);

const crossings = findCrossings(
  (instant) => elapsed(instant) - 5,
  from,
  to,
  { stepSeconds: 1, toleranceSeconds: 0.001 }
);
const maxima = findLocalMaxima(
  (instant) => -((elapsed(instant) - 3.5) ** 2),
  from,
  to,
  { stepSeconds: 1, toleranceSeconds: 0.001 }
);

assert.equal(crossings.length, 1);
assert.equal(crossings[0].direction, 1);
assert.ok(Math.abs(elapsed(crossings[0].instant) - 5) < 0.001);
assert.equal(maxima.length, 1);
assert.ok(Math.abs(elapsed(maxima[0].instant) - 3.5) < 0.001);

console.log({ crossings, maxima });
