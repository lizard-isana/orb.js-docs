import * as Orb from '@lizard-isana/orb';
import { MARS_FULL_COEF } from '@lizard-isana/orb/vsop87a/mars';

Orb.registerVSOP87A('Mars', MARS_FULL_COEF);
const position = new Orb.Mars({ vsop87a: 'full' }).xyz(
  new Date('2026-07-18T12:00:00Z')
);

if (![position.x, position.y, position.z].every(Number.isFinite)) {
  throw new Error('Expected a finite full-table Mars position');
}

console.log(position);
