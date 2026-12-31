import { AstroInstant } from '@lizard-isana/orb/time';
import { createSatellite } from '@lizard-isana/orb/sgp4';

const satellite = createSatellite({
  line1: '1 25544U 98067A   20014.52632156  .00016717  00000-0  10270-3 0  9015',
  line2: '2 25544  51.6423  33.7380 0004871 130.9389 229.2183 15.49556564  8038'
});
const instant = AstroInstant.fromISO('2020-01-14T12:37:54Z');
const state = satellite.state(instant);
const subpoint = satellite.geodetic(instant);

if (![...state.r, ...state.v, subpoint.latitude, subpoint.longitude, subpoint.height].every(Number.isFinite)) {
  throw new Error('Expected finite TEME state and WGS-84 subpoint');
}

console.log({ state, subpoint });
