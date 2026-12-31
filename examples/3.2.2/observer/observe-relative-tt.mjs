import assert from 'node:assert/strict';
import { AstroInstant } from '@lizard-isana/orb/time';
import { makeState, DEG } from '@lizard-isana/orb/frames';
import { earthEpv00, sunEpv00 } from '@lizard-isana/orb/models/earth-epv00';
import { createStateInterpolator } from '@lizard-isana/orb/interpolation';
import { createObserver } from '@lizard-isana/orb/observer';

const t = AstroInstant.fromISO('2026-07-18T12:00:00Z');
const start = t.addSeconds(-1800);
const end = t.addSeconds(1800);
const location = { latitude: 35.68 * DEG, longitude: 139.76 * DEG, height: 0 };
const options = { lightTime: true, aberration: true, meta: true };

// Only the state interpolator uses TT days from J2000. Keep the original
// AstroInstant for model evaluation, returned states and observation.
function ttDay(time) {
  const [whole, fraction] = time.jd2parts('tt');
  return (whole - 2451545) + fraction;
}

function sampledEpv00(model) {
  const rows = [start, end].map(time => {
    const { center, frame, r, v } = model.state(time);
    return { jd: ttDay(time), center, frame, r, v };
  });
  const { center, frame } = rows[0];
  const at = createStateInterpolator(rows, { center, frame, timeScale: 'tt', units: 'KM-S' });
  return {
    // Record the source separately from the interpolation method and error.
    provenance: { source: model.provenance.source },
    state(time) {
      const { r, v } = at(ttDay(time));
      return makeState({ t: time, center, frame, r, v });
    }
  };
}

const sun = sampledEpv00(sunEpv00);
const site = createObserver(location, { earth: sampledEpv00(earthEpv00) });
const regular = createObserver(location);
const direct = regular.observe(sunEpv00, t, options);
for (const [observer, body] of [[site, sun], [regular, sun], [site, sunEpv00]]) {
  const result = observer.observe(body, t, options);
  assert.ok(result.meta.source.includes('erfa-epv00'));
  // Local regression tolerance for this pair of samples.
  const delta = result.azimuth - direct.azimuth;
  assert.ok(Math.abs(Math.atan2(Math.sin(delta), Math.cos(delta))) < 1e-7);
  assert.ok(Math.abs(result.elevation - direct.elevation) < 1e-7);
  assert.doesNotThrow(() => observer.observe(body, start, { ...options, lightTime: false }));
  assert.throws(() => observer.observe(body, start, options), RangeError);
  console.log({ azimuthDeg: result.azimuth / DEG, elevationDeg: result.elevation / DEG });
}
