import { fitMeanElements } from '@lizard-isana/orb/mean-elements/fit';
import { propagateMeanElements, positionOnEllipse } from '@lizard-isana/orb/mean-elements';

const epoch = 2461284.5;
const mu = 42828.375566;
const a = 9400;
const n = Math.sqrt(mu / a ** 3);
const samples = Array.from({ length: 64 }, (_, day) => ({
  jd: epoch + day, semiMajorAxis: a, eccentricity: 0, inclination: 0.2,
  raan: 0.7 - 0.01 * day, argumentOfPeriapsis: 0,
  trueAnomaly: n * day * 86400, meanMotion: n
}));
const saved = JSON.stringify(fitMeanElements(samples, {
  center: 'mars', frame: 'ecliptic-j2000', timeScale: 'tdb',
  units: 'KM-S', mu, pole: [0, 0, 1]
}));

const model = JSON.parse(saved);
const { r, ellipse, eccentricAnomaly } = propagateMeanElements(model, epoch + 15.5);
const line = Array.from({ length: 361 }, (_, i) =>
  positionOnEllipse(ellipse, i * Math.PI / 180)
);
const point = positionOnEllipse(ellipse, eccentricAnomaly);
if (!(Math.hypot(...r.map((x, i) => x - point[i])) < 1e-6)) {
  throw new Error('Marker is off the ellipse');
}
console.log(model.fit, r, line.length);
