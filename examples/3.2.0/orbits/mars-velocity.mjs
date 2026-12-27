import { Mars, registerVSOP87A } from '@lizard-isana/orb';
import { MARS_FULL_COEF } from '@lizard-isana/orb/vsop87a/mars';
import { AstroInstant } from '@lizard-isana/orb/time';
import { adaptLegacyPlanet } from '@lizard-isana/orb/frames';
import { createStateInterpolator } from '@lizard-isana/orb/interpolation';

registerVSOP87A('Mars', MARS_FULL_COEF);
const mars = adaptLegacyPlanet(new Mars({ vsop87a: 'full' }));
const t = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const position = time => mars.state(time).r;
const h = 60;
const rows = [-10800, 10800].map(seconds => {
  const time = t.addSeconds(seconds);
  const before = position(time.addSeconds(-h));
  const after = position(time.addSeconds(h));
  const v = after.map((x, i) => (x - before[i]) / (2 * h));
  return { jd: time.jd('tt'), r: position(time), v };
});
const at = createStateInterpolator(rows, {
  frame: 'ecliptic-j2000', center: 'sun', timeScale: 'tt', units: 'KM-S'
});
for (const seconds of [-5400, 0, 5400]) {
  const time = t.addSeconds(seconds);
  const direct = position(time);
  const errorM = 1000 * Math.hypot(...at(time.jd('tt')).r.map((x, i) => x - direct[i]));
  // Regression bound for these three dates only.
  if (!(errorM < 5)) throw new Error('Check sampling and units for this interval');
  console.log({ seconds, errorM });
}
