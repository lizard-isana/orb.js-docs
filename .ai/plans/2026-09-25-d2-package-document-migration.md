# D2 package-document migration

Status: complete

## Goal

Adapt the orb.js 3.1.1 README, English/Japanese usage guides, and English/
Japanese v2 migration guides into the site's accepted information architecture.
The package repository remains the canonical release record; this repository
owns the navigable presentation.

## Provenance

The source revision is orb.js commit
`3681515d138661420295c2b005f702040515fe55`, the commit resolved by tag
`v3.1.1`. `sources/3.1.1/manifest.json` records every input document's SHA-256
and maps each migrated section to one canonical site route. Builds do not read
the neighboring orb.js checkout.

## Migration rules

- Split prose by user intent instead of reproducing a monolithic usage page.
- Give every migrated source section one canonical route; link to it from
  orientation/index pages rather than duplicating explanations.
- Keep API signatures and exhaustive member behavior in API Reference for D3.
- Keep source examples once under `examples/3.1.1/`, test them, and import the
  same files into both locales.
- Keep English and Japanese routes, API mappings, and source-section mappings
  equal.
- State units, frames, centers, time scales, defaults, corrections, and omitted
  effects where they affect a workflow.

## Canonical destinations

| Source concern | Canonical destination |
|---|---|
| install and loading | `start-here/installation` |
| compatible vs structured API | `start-here/api-surfaces` |
| browser UMD and preflight | `start-here/browser` |
| time scales and duration semantics | `concepts/time` |
| frames, centers, and origins | `concepts/frames-centers` |
| units, states, and geodesy | `concepts/units-state` |
| models and opt-in corrections | `concepts/models-corrections` |
| accuracy, validity, and provenance | `concepts/accuracy-provenance` |
| compatible/structured composition | `concepts/composition` |
| task workflows | `guides/*` |
| release-specific changes | `migration/*` |
| environments, sources, fixtures, package architecture, contribution | `development/*` |

## Acceptance

- [x] Every manifest section resolves to a stable English and Japanese page.
- [x] Each destination declares its `sourceSections` in frontmatter.
- [x] All stable locale routes remain structurally identical.
- [x] All embedded runnable examples execute against the pinned package.
- [x] Production build, link, search, draft, provenance, and inventory checks pass.
- [x] `.ai/STATUS.md` records D2 verification and the next D3 boundary.
