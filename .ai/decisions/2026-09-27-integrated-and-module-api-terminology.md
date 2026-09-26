# Integrated and module API terminology

Status: accepted

Date: 2026-09-27

## Decision

The public manual names orb.js's two complementary calculation routes:

- **Integrated API (`Orb.*`)**: the package-root and UMD surface that combines
  the documented model, time processing, coordinate conventions, units, and
  recognized conversions for a supported body or task.
- **Module API (subpaths)**: individual ESM imports such as `/time`, `/frames`,
  `/observer`, and `/events` that callers combine into an explicit calculation
  path.

Japanese pages use **統合API（`Orb.*`）** and **モジュールAPI（サブパス）**.

The distinction is responsibility, not numerical quality. The Integrated API
lets orb.js assemble a supported route and is designed to be difficult to
misconnect within that route, but does not expose every intermediate choice.
The Module API gives the caller finer control and explicit intermediate state,
while making the caller responsible for consistent time, frame, center, units,
model, corrections, and validity.

## Reserved terminology

- **compatible / 互換** describes lifecycle or backward compatibility. It is
  not the name of the Integrated API.
- **structured / 構造化** describes a value shape whose metadata is explicit.
  It is not the name of the Module API.
- **legacy** and **deprecated** retain their existing lifecycle meanings and
  must not be inferred merely from which route an API belongs to.

## Consequences

- Orientation, concepts, guides, reference introductions, migration prose,
  and navigation use the accepted route names consistently.
- A page may still say “structured state” or “backward compatible” when that
  is the actual claim.
- Pages must not imply that the Module API is inherently more accurate. Model,
  coefficient data, corrections, inputs, validity range, and tolerance decide
  the numerical contract.
- Integrating both routes through a documented adapter is a supported design,
  not a temporary migration state.
