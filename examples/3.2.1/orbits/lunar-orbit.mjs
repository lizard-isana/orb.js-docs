import { Luna } from '@lizard-isana/orb';
import { AstroInstant } from '@lizard-isana/orb/time';
import { adaptLegacyMoon, transform } from '@lizard-isana/orb/frames';
import { GM, stateToElements } from '@lizard-isana/orb/kepler';
import { createElementInterpolator } from '@lizard-isana/orb/interpolation';
import { fitMeanElements } from '@lizard-isana/orb/mean-elements/fit';
import { propagateMeanElements, positionOnEllipse } from '@lizard-isana/orb/mean-elements';

const moon = adaptLegacyMoon(new Luna());
const t = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const mu = GM.earth + GM.moon;
const frame = 'ecliptic-j2000';
const position = time => transform(moon.state(time), { frame }).r;
const rows = Array.from({ length: 32 }, (_, i) => {
  const time = t.addSeconds((i - 15.5) * 86400);
  const before = position(time.addSeconds(-60));
  const v = position(time.addSeconds(60)).map((x, k) => (x - before[k]) / 120);
  const elements = stateToElements({ r: position(time), v }, mu);
  const meanMotion = Math.sqrt(mu / elements.semiMajorAxis ** 3);
  return { ...elements, jd: time.jd('tt'), meanMotion };
});
const options = { center: 'earth', frame, timeScale: 'tt', units: 'KM-S', mu };
const model = fitMeanElements(rows, { ...options, pole: [0, 0, 1] });
const jd = t.jd('tt');
const interpolated = createElementInterpolator(rows, options)(jd);
const mean = propagateMeanElements(model, jd);
const line = Array.from({ length: 361 }, (_, i) =>
  positionOnEllipse(mean.ellipse, i * Math.PI / 180)
);
const reference = position(t);
const errorKm = r => Math.hypot(...r.map((x, i) => x - reference[i]));
const interpolatedKm = errorKm(interpolated.r), meanKm = errorKm(mean.r);
if (![interpolatedKm, meanKm, ...line.flatMap(p => [...p])].every(Number.isFinite)) {
  throw new Error('Check lunar elements and time scale');
}
console.log({ interpolatedKm, meanKm, warnings: model.fit.warnings, points: line.length });
