# orb.js documentation architecture

Status: accepted and active

Initial runtime target: `@lizard-isana/orb@3.1.1`

Provenance: adapted on 2026-09-25 from
`orb.js/.ai/plans/2026-09-25-orb-docs-project-architecture.md` at orb.js commit
`0c66c04`. The private-until-launch policy below supersedes that document's
initial assumption that the repository would start public.

## Purpose and boundaries

This repository builds a navigable, searchable, bilingual reference for the
complete supported orb.js package surface. It is separate from the runtime so
documentation can evolve without an npm release and so Astro's toolchain does
not affect orb.js's consumer compatibility matrix.

The orb.js repository owns implementation, tests, release metadata, concise
package-local guides, source-level JSDoc conventions, and future
machine-readable runtime contracts. This repository owns the site information
architecture, detailed reference prose, translations, version-pinned examples,
API snapshots, search, presentation, and deployment.

Source JSDoc improves implementation readability and may be checked in orb.js,
but it is not site source. Standard JSDoc tags are preferred. The reserved
`@orbContract traceable` tag belongs to the release-unassigned traceability
experiment and is not retrofitted into 3.1.1 for this project.

This project is not an astronomy textbook, a source-code annotation site, a
live IDE, or the future trace-driven educational visualization site.

## Technology and publication

- Astro and Starlight, fully prerendered.
- Node 22.12 or later, npm, committed lockfile, `private: true`.
- English at the root and Japanese at `/ja/`, with matching slugs.
- Built-in Starlight features before community plugins.
- One stable site, no public version selector initially.
- Local development may show `draft: true` pages; production excludes them.
- The repository stays private through D3. At D4, audit history, workflows,
  and `.ai/` for publishability, then make it public, enable GitHub Pages,
  verify the site, and only then link it from orb.js.
- There is no hosted pull-request or next-version preview initially. Revisit
  Cloudflare Pages or another host only when parallel review justifies it.

The intended public URL after D4 is
`https://lizard-isana.github.io/orb.js-docs/`.

## Version contract

Stable documentation pins an exact npm artifact. The target record contains:

- package name and version;
- npm integrity and tarball URL;
- source repository, tag, and exact commit;
- snapshot generation timestamp and tool revision;
- documentation revision once committed.

Examples and inventory checks execute against the installed package, never an
unrecorded sibling checkout. A future package update is an explicit reviewed
change, not a floating dependency update.

`draft` is publication state, not runtime targeting. Future 3.2 work also
needs explicit target metadata and must run against an exact prerelease or
packed artifact.

## Content architecture

Both locales use this topology:

```text
Start Here
  Overview, Installation, Quick Start, Choosing an API Surface, Browser Usage
Core Concepts
  Time, Frames and Centers, Units and State, Models and Corrections,
  Accuracy and Provenance, Compatible and Structured Composition
Guides
  Positions, Observers, Kepler, SGP4, Events, Full VSOP87A,
  Errors and Reproducibility
API Reference
  package root, compatibility, time, frames, geodesy, vocab, kepler,
  earth-epv00, observer, events, sgp4, vsop87a/*
Migration
  v2.4.1 to v3.1, v3.0 to v3.1
Development and Models
  environments, numerical sources, fixtures, package architecture,
  contributing
```

Orientation pages help users choose. Concepts explain shared semantics. Guides
complete tasks. Reference pages own signatures and behavior. Migration pages
stay release-specific.

The site serves readers who may know JavaScript without knowing astronomical
calculation, or astronomy without knowing JavaScript well. Content therefore
separates the astronomical meaning of a calculation from its JavaScript
calling contract. It uses precise specialist terms, but introduces each term
with enough context for a reader to identify what kind of thing it is, what it
does here, and what formal name to search for. The detailed editorial contract
is `.ai/CONTENT_GUIDE.md`.

## API inventory contract

D0 records the released artifact before finalizing page granularity. Observable
facts and reviewed intent are separate files:

```text
api/snapshots/3.1.1/package-exports.generated.json
api/snapshots/3.1.1/public-api.json
api/snapshots/3.1.1/provenance.json
```

D3 adds a reviewed, bilingual semantic layer without turning source JSDoc into
site source:

```text
api/reference/3.1.1/contracts.json
```

The layer groups APIs that share one contract while resolving every export,
member, and significant result shape to an exact stable HTML anchor. Generated
inventory remains visible separately so observable runtime facts and reviewed
meaning are not conflated.

Generated facts include package export keys and targets, explicit subpath
module exports, concrete wildcard modules, compatible root and UMD names, and
package-visible escape hatches. Runtime/source review supplements module
enumeration for constructors, factories, instance methods, aliases, and result
shapes.

Every reviewed entry uses independent axes:

```text
audience: public | package-internal | private
exposure: documented-export | compatibility-export | wildcard-reachable | unexported
lifecycle: stable | legacy | deprecated | experimental
```

`legacy` remains supported unless separately deprecated. Reachability does not
make an internal helper public, but removing a reachable path remains a
compatibility decision.

Stable identifiers follow forms such as:

```text
root.Observation
root.Observation#azel
time.AstroInstant
frames.transform
vsop87a.saturn.SATURN_FULL_COEF
```

Locale pages may refer to shared IDs using `apiEntries` metadata. Reference
pages render the shared semantic contract layer directly. Every public entry
maps to a page and anchor; aliases point to canonical contracts instead of
duplicating prose.

## Reference and example requirements

Reference entries state, where applicable: subpath, kind, signature, defaults,
accepted inputs, return shape, units, frame and center, time scale and epoch,
model, applied and omitted corrections, validity, errors, mutability, example,
relationships, aliases, and version availability.

Runnable examples live once under `examples/<version>/`, run in CI against the
pinned package, and are embedded from that same raw source. Inputs are fixed and
network-independent. Expected floating-point results use meaningful tolerances
and do not imply excess precision. Browser-only examples receive an explicit
manual verification record until browser automation is justified.

## Automated gates

CI checks:

- clean installation and production build;
- Astro/content validation and internal links;
- exact package provenance;
- generated package facts are current;
- every observed entry/export has reviewed classification;
- every supported public entry has a documentation mapping;
- no documentation entry refers to a missing API;
- exposed internal/private paths have explicit reasons;
- displayed runnable examples pass;
- stable pages target the pinned version and drafts remain excluded; and
- locale topology matches or has an explicit fallback declaration.

Exceptions never hide inventory entries; they state why full public reference
treatment does not apply.

## Milestones

- D0 — repository, toolchain, provenance, complete inventory/classification,
  schema, vertical slices, and verification commands.
- D1 — final site shell, navigation, search, locale topology, stable identity,
  and draft behavior.
- D2 — migrate and restructure existing package documentation.
- D3 — complete semantic API reference and runnable-example coverage.
- D4 — public audit, public repository, Pages deployment, visual/accessibility
  checks, and orb.js link.
- D5 — reproducible future-version prerelease input; traceable documentation
  remains separate until its experiment is accepted and assigned to a runtime
  release.

Detailed D0 acceptance criteria and progress live in the active plan and
`STATUS.md`.
