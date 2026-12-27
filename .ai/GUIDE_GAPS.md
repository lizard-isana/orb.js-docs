# Guide coverage gaps

Status: D5a guide review, including the planetarium follow-up

Updated: 2026-12-27

## Boundary used by this audit

- `concepts/` defines the library-wide representation model: API surfaces,
  time values, frames and centers, units and states, models and corrections,
  accuracy, validity, and provenance.
- `guides/` completes one calculation or programming task with executable
  code, named inputs and outputs, astronomical assumptions, interpretation,
  and omitted effects.
- `reference/` owns signatures, fields, defaults, errors, and exhaustive API
  coverage.

A concept page may show identifiers or data shapes, but it should not be the
only place where a public calculation is taught. A reference example does not
replace a task guide when the inputs or astronomical result require
interpretation.

## Added by the first audit

- Time-scale conversion now owns the `Date`/`AstroInstant` workflow.
- Coordinate-frame transformation now has a bilingual executable guide.
- WGS-84 geodetic/ECEF conversion now has a bilingual executable guide.
- The corresponding concept pages retain only shared representation rules and
  link to the calculation guides.

## Completed P1 coverage

1. **Structured Kepler conversion.** The Kepler guide now runs a structured
   element/state round trip and demonstrates the circular/equatorial
   singular-case convention.
2. **Event families.** The Events guide now runs principal lunar phases,
   satellite passes, and generic crossing/local-maximum examples in addition
   to rise/set/transit. Generic roots and extrema remain on the Events page as
   the bounded numerical primitives underlying the astronomical searches.
3. **Errors and reproducibility.** The guide now catches and checks a
   validation error, and builds a fixed-input provenance record with a
   regression tolerance explicitly separated from physical accuracy.
4. **Structured Earth/Sun ephemeris states.** A bilingual EPV00 task guide now
   explains time scale, center, frame, units, validity, omitted corrections,
   and when to choose the structured model.

## Proposed next work

### P2 — Covered after the planetarium trial

1. The [Mars observation](../examples/3.2.0/observer/observe-mars.mjs) and
   [interpolated observation](../examples/3.2.0/observer/observe-interpolated.mjs)
   exercise both model boundaries. Adapter defaults are listed in the frames
   reference. The observer reference explains the Earth model requirements.
2. The [star direction example](../examples/3.2.0/frames/star-direction.mjs)
   composes Earth-fixed and local rotations without a position translation.

## Not separate guides

- Vocabulary constants and compatibility diagnostics remain reference or
  orientation material; they are not astronomical calculations.
- Package layout, source generation, and fixture maintenance remain under
  Development and Models.
- Model definitions shared by several calculations remain concepts; only the
  act of selecting or applying a model belongs in a guide.
