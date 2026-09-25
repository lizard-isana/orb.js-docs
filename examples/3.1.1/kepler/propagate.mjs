import { GM, propagateKepler } from '@lizard-isana/orb/kepler';

const state = propagateKepler(
  [7000, 0, 0],
  [0, 7.5, 1],
  600,
  GM.earth
);

if (![...state.r, ...state.v].every(Number.isFinite)) {
  throw new Error('Expected a finite propagated state');
}

console.log(state);
