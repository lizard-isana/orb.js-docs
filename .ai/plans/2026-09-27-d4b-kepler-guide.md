# D4b Kepler guide clarification

Status: complete

## Goal

Make the Kepler guide begin with the common task of deriving position and
velocity from orbital elements, distinguish the classical elliptic Kepler
equation from universal-variable state propagation, and record the planned
`propagateKepler` to `propagateTwoBody` rename without claiming that the new
name exists in the pinned 3.1.1 package.

## Acceptance

- [x] English and Japanese guides introduce orbital shape, orientation, and
      phase before low-level Cartesian state propagation.
- [x] The guide explains the elliptic Kepler equation and how orb.js 3.1.1
      uses it when `mean_anomaly` and `epoch` are supplied.
- [x] The guide distinguishes `Orb.Kepler`, `elementsToState()`,
      `stateToElements()`, and direct two-body state propagation.
- [x] The planned `propagateTwoBody()` name is visible but explicitly marked
      unavailable in the pinned 3.1.1 artifact.
- [x] New examples remain executable against 3.1.1 and the full check passes.
