import assert from 'node:assert/strict';
import { AstroInstant } from '@lizard-isana/orb/time';

const instant = AstroInstant.fromISO('2025-01-01T00:00:00Z', { dut1: 0.1 });

assert.equal(instant.toISOString(), '2025-01-01T00:00:00.000Z');
assert.equal(instant.dut1, 0.1);
assert.ok(Math.abs(instant.jd('utc') - 2460676.5) < 1e-9);

console.log({
  utc: instant.toISOString(),
  jdUtc: instant.jd('utc'),
  jdTt: instant.jd('tt')
});
