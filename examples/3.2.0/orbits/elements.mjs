import { createElementInterpolator } from '@lizard-isana/orb/interpolation';

const epoch = 2461284.5;
const mu = 42828.375566;
const a = 9400;
const n = Math.sqrt(mu / a ** 3);
const rows = [0, 1].map(day => ({
  jd: epoch + day, semiMajorAxis: a, eccentricity: 0, inclination: 0.2,
  raan: 0.7, argumentOfPeriapsis: 0, trueAnomaly: n * day * 86400
}));
const stateAt = createElementInterpolator(rows, {
  center: 'mars', frame: 'ecliptic-j2000', timeScale: 'tdb', units: 'KM-S', mu
});
const { r, v } = stateAt(epoch + 0.25);
if (!(Math.abs(Math.hypot(...r) - a) < 0.001)) throw new Error('Unexpected radius');
console.log({ km: r, kmPerSecond: v });
