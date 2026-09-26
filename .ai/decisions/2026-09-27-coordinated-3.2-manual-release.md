# Coordinate the first public manual with orb.js 3.2

Date: 2026-09-27

Status: accepted

## Decision

The first public detailed orb.js manual will document the exact
`@lizard-isana/orb@3.2.0` release and will be published together with that
runtime release.

The currently verified 3.1.1 artifact remains the private, reproducible
evidence baseline for examples, API inventories, contracts, and provenance.
It is not a separate manual target and will not be launched as a public
manual. The D4 public-launch timing in
`2026-09-25-private-until-launch.md` is therefore superseded; its repository
audit and deployment checks remain required for the coordinated 3.2 launch.

Manual review is part of 3.2 scope discovery. Findings that imply a runtime
change are recorded in `../3.2_FINDINGS.md`, classified for compatibility and
risk, and handed to the orb.js repository before they are described as part of
the stable contract. Documentation-only corrections can proceed directly.

Until an exact 3.2 candidate artifact is available:

- every page intended for the first public manual targets the buildable 3.2
  preview;
- runnable evidence and generated API facts continue to use 3.1.1, while
  versioned 3.2 examples remain pending;
- proposed 3.2 APIs are labelled as preview release contracts rather than
  claims about the installed evidence package; and
- the site-wide manual manifest remains non-publishable.

When the candidate artifact is delivered, create versioned 3.2 examples,
inventories, contracts, and source provenance. Do not overwrite or relabel the
3.1.1 evidence.

The traceability work previously associated with 3.2 is not part of the v3 or
3.2 release line. It remains a release-unassigned experiment and is not a gate
for the runtime or manual release.

## Workstream ownership

The documentation workstream owns changes in the `orb.js-docs` repository.
It may inspect the orb.js repository as read-only evidence for current
behavior, accepted decisions, tests, exports, and release artifacts, but it
does not modify or commit orb.js files.

If manual review identifies a runtime change, this workstream records the
evidence, intended contract, compatibility concerns, and required verification
in `../3.2_FINDINGS.md`. Implementation and runtime-side decisions are handed
to a separate orb.js workstream. Only accepted and verified results return to
this repository as documentation inputs.

## Initial API direction

For two-body state propagation, the 3.2 manual will use
`propagateTwoBody()` as the preferred name. `propagateKepler()` is expected to
remain a supported compatibility alias to the same function object. This is a
3.2 candidate contract until it is implemented and verified against the exact
candidate package.

## Consequences

- Content review and 3.2 runtime scope collection can proceed together.
- A manual finding does not become a documented stable API merely by being
  entered in the findings ledger.
- Publication status switches only after artifact-based verification; page
  frontmatter does not need a release-time bulk rewrite.
- Runtime and documentation release notes must identify the same accepted
  changes and compatibility guarantees.
- Cross-repository coordination uses explicit findings and artifact handoffs;
  it does not blur repository or thread ownership.
