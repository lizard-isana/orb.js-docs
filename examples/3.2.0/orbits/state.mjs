import { createStateInterpolator } from '@lizard-isana/orb/interpolation';

const epoch = 2461284.5;
const stateAt = createStateInterpolator([
  { jd: epoch, r: [9400, 0, 0], v: [0, 2.13, 0] },
  { jd: epoch + 60 / 86400, r: [9399.13, 127.8, 0], v: [-0.029, 2.13, 0] }
], {
  center: 'mars', frame: 'ecliptic-j2000', timeScale: 'tdb',
  units: 'KM-S', maxGapSeconds: 90
});
const { r, v } = stateAt(epoch + 30 / 86400);
if (Math.abs(r[1] - 63.9) > 0.001 || Math.abs(v[1] - 2.13) > 0.001) {
  throw new Error('Unexpected midpoint');
}
console.log({ km: r, kmPerSecond: v });
