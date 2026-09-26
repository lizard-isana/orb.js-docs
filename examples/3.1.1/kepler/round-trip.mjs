import assert from 'node:assert/strict';
import { elementsToState, GM, stateToElements } from '@lizard-isana/orb/kepler';

const elements = {
  semiMajorAxis: 7000,
  eccentricity: 0.1,
  inclination: 0.5,
  raan: 1.0,
  argumentOfPeriapsis: 0.7,
  trueAnomaly: 1.2
};

const state = elementsToState(elements, GM.earth);
const recovered = stateToElements(state, GM.earth);

for (const key of Object.keys(elements)) {
  assert.ok(Math.abs(recovered[key] - elements[key]) < 1e-10, key);
}

const circularEquatorial = stateToElements(
  elementsToState({
    semiMajorAxis: 7000,
    eccentricity: 0,
    inclination: 0,
    trueAnomaly: 1.2
  }, GM.earth),
  GM.earth
);

assert.equal(circularEquatorial.raan, 0);
assert.equal(circularEquatorial.argumentOfPeriapsis, 0);
assert.ok(Math.abs(circularEquatorial.trueAnomaly - 1.2) < 1e-10);

console.log({ state, recovered, circularEquatorial });
