import assert from 'node:assert/strict';
import * as Orb from '@lizard-isana/orb';
import { AstroInstant } from '@lizard-isana/orb/time';

const date = new Date('2025-01-01T00:00:00Z');

const compatible = new Orb.Time(date);
const instant = AstroInstant.fromDate(date, { dut1: 0.1 });

assert.equal(instant.toDate().getTime(), date.getTime());
assert.ok(Math.abs(compatible.jd() - instant.jd('utc')) < 1e-9);
assert.ok(Math.abs(compatible.jd_tt() - instant.jd('tt')) < 1e-9);

console.log({
  compatible: {
    jdUtc: compatible.jd(),
    jdTt: compatible.jd_tt()
  },
  structured: {
    jdUtc: instant.jd('utc'),
    jdUt1: instant.jd('ut1'),
    jdTt: instant.jd('tt'),
    dut1: instant.dut1
  }
});
