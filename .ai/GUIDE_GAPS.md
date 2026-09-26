# Guide coverage gaps

Status: active D5a content audit

Updated: 2026-09-27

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

## Proposed next work

### P1 — Complete calculations already claimed by a guide

1. **Structured Kepler conversion.** The Kepler guide explains
   `elementsToState()` and `stateToElements()`, but its executable example uses
   compatible `Orb.Kepler`. Add a structured round-trip example, including the
   circular/equatorial singular-case convention.
2. **Event families.** The Events guide claims rise/set/transit, lunar phases,
   maxima, and satellite passes, but only runs a rise/set/transit example. Add
   executable examples for principal phases and satellite passes. Decide
   whether generic roots/extrema belong on the same page or a separate
   numerical-search guide.
3. **Errors and reproducibility.** The guide has no executable example. Add one
   example that catches a validation error and one reproducibility record with
   fixed time, model/options, provenance, and a justified tolerance.

### P1 — Add an unrepresented public calculation

4. **Structured Earth/Sun ephemeris states.** `earthEpv00` and `sunEpv00` have
   a tested reference example but no task guide explaining center, frame,
   units, validity, and when to choose them instead of compatible Sun/planet
   models. Add a bilingual structured-ephemeris guide.

### P2 — Add workflows when reader demand justifies them

5. **Compatible-to-structured adapters.** The API-surface concept explains the
   boundary, but a migration-style guide could show one legacy body adapted
   into a structured observer/frame pipeline without implying that adapters
   repair ambiguous metadata.
6. **ENU and horizontal vector conversion.** The geodesy guide names the
   continuation from ECEF to ENU and horizontal coordinates. Add a second
   executable example if users need the low-level vector workflow separately
   from the higher-level observer guide.

## Not separate guides

- Vocabulary constants and compatibility diagnostics remain reference or
  orientation material; they are not astronomical calculations.
- Package layout, source generation, and fixture maintenance remain under
  Development and Models.
- Model definitions shared by several calculations remain concepts; only the
  act of selecting or applying a model belongs in a guide.
