import assert from 'node:assert/strict';
import {
  ecefToGeodetic,
  geodeticToEcef
} from '@lizard-isana/orb/geodesy';

const tokyo = {
  latitude: 35.658 * Math.PI / 180,
  longitude: 139.741 * Math.PI / 180,
  height: 0.025
};
const ecef = geodeticToEcef(tokyo);
const roundTrip = ecefToGeodetic(ecef);

assert.ok([...ecef].every(Number.isFinite));
assert.ok(Math.abs(roundTrip.latitude - tokyo.latitude) < 1e-12);
assert.ok(Math.abs(roundTrip.longitude - tokyo.longitude) < 1e-12);
assert.ok(Math.abs(roundTrip.height - tokyo.height) < 1e-9);

console.log({ ecef, roundTrip });
