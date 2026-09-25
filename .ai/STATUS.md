# Status

Updated: 2026-09-25

## Current milestone

D3 — Semantic API reference (complete)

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

## D1 checklist

- [x] Require target, API version, content type, translation status, and API
      identifiers through the shared content schema.
- [x] Create stable Start Here, Core Concepts, Guides, API Reference,
      Migration, and Development and Models routes in both locales.
- [x] Create an index page for every supported package root/subpath group.
- [x] Configure deliberate sidebar order with matching Japanese labels.
- [x] Display `orb.js 3.1.1` globally and add a version/provenance page.
- [x] Add source repository and per-page edit links.
- [x] Verify Pagefind indexes equal English and Japanese page sets.
- [x] Keep the 3.2 traceable page local-only with independent `next` and
      `draft` metadata.
- [x] Keep CI verification-only with no deployment workflow.

## D1 verification

- The user confirmed that `npm run dev` starts the local preview.
- `npm run check` passes with 43 content files: 21 stable routes per locale
  plus one English fallback draft.
- Content checks recognize 306 valid API IDs and map all 19 importable module
  groups to real reference pages.
- Astro generated 43 production HTML pages: 42 localized content pages and
  the default 404 page.
- Pagefind indexed 21 pages for English and 21 for Japanese.
- Production link, stable identity, edit-link, and draft-exclusion checks pass.

## D2 checklist

- [x] Pin five package-local source documents by commit and SHA-256.
- [x] Map 28 source sections to one canonical site route each.
- [x] Expand Start Here with installation, API-surface choice, and browser usage.
- [x] Add six shared-concept pages in English and Japanese.
- [x] Add seven task-oriented guides in English and Japanese.
- [x] Adapt the v2.4.1→v3.1 and v3.0→v3.1 migration guides.
- [x] Add environment, numerical-source, fixture, package-architecture, and
      contribution pages.
- [x] Store and execute seven shared examples, embedding each in both locales.
- [x] Validate migrated source mappings and locale parity in CI checks.

## D2 verification

- `npm run check` passes locally on Node 24.14.1 and npm 11.19.0.
- The site contains 44 stable routes per locale plus one English fallback draft.
- The production build contains 89 HTML pages: 88 localized stable content
  pages plus the default 404 page.
- Pagefind indexes 44 English and 44 Japanese pages.
- All seven runnable examples execute against `@lizard-isana/orb@3.1.1` and
  are embedded from the same files in both locales.
- Provenance checks pin five D2 source documents and 28 canonical section
  mappings at orb.js commit `3681515d138661420295c2b005f702040515fe55`.
- Existing non-fatal Astro/Starlight Rolldown and default-404 warnings remain
  unchanged.

## D3 checklist

- [x] Add a schema-validated bilingual semantic contract layer for 3.1.1.
- [x] Group related and aliased APIs without duplicating reference prose.
- [x] Give every reviewed export, class member, and result shape one stable
      anchor on its canonical reference page.
- [x] Keep the seven exposed package-internal/private members visible and
      explicitly outside the public API contract.
- [x] Render the same semantic surface in English and Japanese, including
      localized result-shape descriptions.
- [x] Add tested examples for compatibility, frames, geodesy, Earth EPV00,
      and vocabulary, and reuse the seven D2 examples where appropriate.
- [x] Verify the generated reference anchors and example embeds in both
      locales after the production build.

## D3 verification

- A clean `npm ci` followed by `npm run check` passes locally on Node 24.14.1
  and npm 11.19.0.
- The semantic layer contains 49 reviewed contract groups across 12 reference
  pages. It covers 306 API IDs exactly once: 299 public and seven non-public.
- All 20 significant result shapes have bilingual descriptions and exact
  anchors in both locales.
- Twelve deterministic examples execute against `@lizard-isana/orb@3.1.1`;
  every reference page group embeds at least one tested example.
- The generated HTML check verifies API, result-shape, group, and example
  anchors across all 24 localized reference pages.
- The production build still contains 89 HTML pages, and Pagefind still
  indexes 44 English and 44 Japanese stable pages.
- English and Japanese Frames reference pages were inspected in the local
  production build at desktop width; contract navigation, signatures, IDs,
  fields, examples, and localized prose render correctly.
- Existing non-fatal Astro/Starlight Rolldown and default-404 warnings remain
  unchanged.

## Next

D4 remains unstarted. Audit the repository, history, workflows, and `.ai/`
records for public release; then make the repository public, enable GitHub
Pages, verify the deployed site, and only afterward add the orb.js link.
