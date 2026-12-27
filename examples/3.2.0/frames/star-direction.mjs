import { AstroInstant } from '@lizard-isana/orb/time';
import { DEG, HOUR, matMul, matVec, transformationMatrix } from '@lizard-isana/orb/frames';
import { enuMatrix, enuToHorizontal } from '@lizard-isana/orb/geodesy';

const t = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const site = { latitude: 35.68 * DEG, longitude: 139.76 * DEG, height: 0 };
const rotation = matMul(enuMatrix(site), transformationMatrix('equatorial-j2000', 'ecef', t));

function horizontal(raHours, decDeg) {
  const a = raHours * HOUR, d = decDeg * DEG;
  const unit = [Math.cos(a) * Math.cos(d), Math.sin(a) * Math.cos(d), Math.sin(d)];
  const { azimuth, elevation } = enuToHorizontal(matVec(rotation, unit));
  return { azimuthDeg: azimuth / DEG, elevationDeg: elevation / DEG };
}

const polaris = horizontal(2.5303, 89.2642);
if (!(Math.abs(polaris.elevationDeg - 35.68) < 1 &&
    Math.min(polaris.azimuthDeg, 360 - polaris.azimuthDeg) < 1)) {
  throw new Error('Check RA units and north');
}
const east = horizontal(20, 0), west = horizontal(8, 0);
if (!(east.azimuthDeg < 180 && west.azimuthDeg > 180)) throw new Error('Check east and west');
console.log({ polaris, east, west });
