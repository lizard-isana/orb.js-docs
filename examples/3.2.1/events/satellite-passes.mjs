import assert from 'node:assert/strict';
import { satellitePasses } from '@lizard-isana/orb/events';
import { DEG } from '@lizard-isana/orb/frames';
import { createObserver } from '@lizard-isana/orb/observer';
import { createSatellite } from '@lizard-isana/orb/sgp4';
import { AstroInstant } from '@lizard-isana/orb/time';

const site = createObserver({
  latitude: 35.658 * DEG,
  longitude: 139.741 * DEG,
  height: 0.025
});
const satellite = createSatellite({
  line1: '1 25544U 98067A   20014.52632156  .00016717  00000-0  10270-3 0  9015',
  line2: '2 25544  51.6423  33.7380 0004871 130.9389 229.2183 15.49556564  8038'
});
const passes = satellitePasses(
  site,
  satellite,
  AstroInstant.fromISO('2020-01-14T00:00:00Z'),
  AstroInstant.fromISO('2020-01-15T00:00:00Z'),
  { minimumElevation: 10 * DEG }
);

assert.ok(passes.length > 0);
assert.ok(passes.every((pass) => (
  pass.rise.instant.utcMs < pass.culmination.instant.utcMs
  && pass.culmination.instant.utcMs < pass.set.instant.utcMs
  && pass.opticalVisibility === 'not-computed'
  && pass.sunlight === 'not-computed'
)));

console.log(passes.map((pass) => ({
  rise: pass.rise.instant.toISOString(),
  culmination: pass.culmination.instant.toISOString(),
  set: pass.set.instant.toISOString(),
  maximumElevationDegrees: pass.culmination.elevation / DEG
})));
