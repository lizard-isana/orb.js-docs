import {
  GM,
  propagateKepler,
  propagateTwoBody
} from '@lizard-isana/orb/kepler';

if (propagateKepler !== propagateTwoBody) {
  throw new Error('Expected propagateKepler to be the compatibility alias of propagateTwoBody');
}

const state = propagateTwoBody(
  [7000, 0, 0],
  [0, 7.5, 1],
  600,
  GM.earth
);

if (![...state.r, ...state.v].every(Number.isFinite)) {
  throw new Error('Expected a finite propagated state');
}

console.log(state);
