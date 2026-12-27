import { Mars, registerVSOP87A } from '@lizard-isana/orb';
import { MARS_FULL_COEF } from '@lizard-isana/orb/vsop87a/mars';
import { AstroInstant } from '@lizard-isana/orb/time';
import { adaptLegacyPlanet, DEG } from '@lizard-isana/orb/frames';
import { createObserver } from '@lizard-isana/orb/observer';

registerVSOP87A('Mars', MARS_FULL_COEF);
const mars = adaptLegacyPlanet(new Mars({ vsop87a: 'full' }), { name: 'Mars' });
const t = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const state = mars.state(t);
if (state.center !== 'sun' || state.frame !== 'ecliptic-j2000' || state.v !== null) {
  throw new Error('Unexpected planetary state');
}

const site = createObserver({ latitude: 35.68 * DEG, longitude: 139.76 * DEG, height: 0 });
const { azimuth, elevation, range, meta } = site.observe(mars, t, {
  lightTime: true, aberration: true, meta: true
});
if (![azimuth, elevation, range].every(Number.isFinite) || range <= 0 ||
    !meta.source.includes('vsop87a') || !meta.source.includes('erfa-epv00')) {
  throw new Error('Check the observation and Earth model');
}
export const display = { azimuthDeg: azimuth / DEG, elevationDeg: elevation / DEG,
  rangeKm: range, sources: meta.source, corrections: meta.quantities.azimuth.corrections };
console.log(display);
