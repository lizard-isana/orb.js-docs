import * as Orb from '@lizard-isana/orb';

const date = new Date('2026-07-18T12:00:00Z');
const sun = new Orb.Sun().radec(date);
const moon = new Orb.Luna().radec(date);
const mars = new Orb.Mars().radec(date);

for (const body of [sun, moon, mars]) {
  if (![body.ra, body.dec, body.distance].every(Number.isFinite)) {
    throw new Error('Expected finite right ascension, declination, and distance');
  }
}

console.log({ sun, moon, mars });
