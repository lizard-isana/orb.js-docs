import assert from 'node:assert/strict';
import { elementsToState, GM } from '@lizard-isana/orb/kepler';

let message = null;

try {
  elementsToState({
    semiMajorAxis: 7000,
    eccentricity: -0.1,
    trueAnomaly: 0
  }, GM.earth);
} catch (error) {
  if (!(error instanceof RangeError)) throw error;
  assert.match(error.message, /eccentricity must not be negative/);
  message = error.message;
}

assert.ok(message, 'Expected invalid orbital elements to throw');
console.log({ handled: 'invalid-input', message });
