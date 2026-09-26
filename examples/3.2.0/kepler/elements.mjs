import * as Orb from '@lizard-isana/orb';

const orbit = new Orb.Kepler({
  semi_major_axis: 1.5,
  eccentricity: 0.1,
  inclination: 8,
  longitude_of_ascending_node: 40,
  argument_of_periapsis: 25,
  mean_anomaly: 15,
  epoch: 2460676.5
});

const state = orbit.xyz(new Date('2025-01-11T00:00:00Z'));

if (![state.x, state.y, state.z, state.xdot, state.ydot, state.zdot].every(Number.isFinite)) {
  throw new Error('Expected a finite position and velocity from orbital elements');
}

console.log(state);
