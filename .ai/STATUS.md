# Status

Updated: 2026-09-25

## Current milestone

D0 — Repository and contract (complete)

## Established

- Local repository and private GitHub remote exist on `main`.
- MIT license is present.
- Runtime target is exactly `@lizard-isana/orb@3.1.1`.
- orb.js source tag `v3.1.1` resolves to
  `3681515d138661420295c2b005f702040515fe55`.
- English root and Japanese `/ja/` topology is accepted.
- GitHub Pages remains disabled until the D4 public-launch gate.
- Source JSDoc and site prose remain separate; traceable annotations are
  planned 3.2 work.

## D0 checklist

- [x] Establish `AGENT.md` and `.ai/` records.
- [x] Adapt the orb.js-side architecture to this repository.
- [x] Initialize and lock the Node/Astro/Starlight toolchain.
- [x] Pin and record the 3.1.1 npm artifact.
- [x] Generate package entries, module exports, wildcard modules, UMD facts,
      and packaged-source class members.
- [x] Review package/module classifications, export aliases, and public class
      members.
- [x] Review factory-returned interfaces and significant structured and
      compatible result shapes.
- [x] Validate stable identifiers and schemas with root, time, frames, and
      VSOP87A vertical slices.
- [x] Add and pass build, link, inventory, locale, provenance, and example
      checks.
- [x] Add private-repository CI without a deployment workflow.

## Verification

A clean `npm ci` followed by `npm run check` passes locally on Node 24.14.1
and npm 11.19.0. It verifies:

- exact npm provenance for `@lizard-isana/orb@3.1.1`;
- 16 package export entries;
- 19 importable modules and 210 module exports;
- 48 matching package-root and UMD `Orb` names;
- 79 files reachable through `src/*` and `dist/*`;
- 10 exported source classes, 96 classified members/properties, and 20
  significant constant, factory-interface, and result shapes;
- seven English content pages, six Japanese counterparts, and one explicit
  fallback draft;
- the shared deterministic `AstroInstant` example;
- Astro type/content checks, static build, Pagefind generation, internal
  links, and production draft exclusion.

The current Astro 7.3.5/Starlight 0.42.4 production build emits non-fatal
Rolldown warnings about Starlight's generated `use astro:head-inject`
directive and a Starlight default-404 lookup warning. The build, routes,
search index, and checks still complete successfully. Track upstream behavior
before treating either warning as a project defect.

## Next

Begin D1 by using the accepted inventory to refine navigation and reference
page granularity. Keep the current D0 index pages as generated-fact views; do
not mistake them for the complete semantic reference planned for D2–D3.
