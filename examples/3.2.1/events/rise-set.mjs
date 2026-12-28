import { AstroInstant } from '@lizard-isana/orb/time';
import { createObserver } from '@lizard-isana/orb/observer';
import { sunEpv00 } from '@lizard-isana/orb/models/earth-epv00';
import { HORIZON_CONSTANTS, riseSetTransit } from '@lizard-isana/orb/events';

const tokyo = createObserver({
  latitude: 35.658 * Math.PI / 180,
  longitude: 139.741 * Math.PI / 180,
  height: 0.025
});
const events = riseSetTransit(
  tokyo,
  sunEpv00,
  AstroInstant.fromISO('2026-07-17T15:00:00Z'),
  AstroInstant.fromISO('2026-07-18T15:00:00Z'),
  { semidiameter: HORIZON_CONSTANTS.meanSolarSemidiameter }
);

if (!['rise', 'set', 'transit'].every((type) => events.some((event) => event.type === type))) {
  throw new Error('Expected one solar rise, set, and transit in the interval');
}

console.log(events);
