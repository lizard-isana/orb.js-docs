import * as Orb from '@lizard-isana/orb';
import { EARTH_FULL_COEF } from '@lizard-isana/orb/vsop87a/earth';
import { MARS_FULL_COEF } from '@lizard-isana/orb/vsop87a/mars';

Orb.registerVSOP87A('Earth', EARTH_FULL_COEF);
Orb.registerVSOP87A('Mars', MARS_FULL_COEF);
const date = new Date('2026-07-18T12:00:00Z');
const tables = { vsop87a: 'full', earthVsop87a: 'full' };
const mars = new Orb.Mars({ ...tables, lightTime: true, aberration: true });
const { ra, dec, distance } = mars.radec(date);
const geometric = new Orb.Mars(tables).radec(date);
if (![ra, dec, distance].every(Number.isFinite) || distance === geometric.distance) {
  throw new Error('Expected a finite light-time corrected range');
}
console.log({ raHours: ra, decDeg: dec, rangeAu: distance });
