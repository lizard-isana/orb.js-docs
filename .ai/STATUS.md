# Status

Updated: 2026-09-27

## Current milestone

D4b — Kepler guide clarification (complete)

## Established

- Local repository and private GitHub remote exist on `main`.
- MIT license is present.
- Runtime target is exactly `@lizard-isana/orb@3.1.1`.
- orb.js source tag `v3.1.1` resolves to
  `3681515d138661420295c2b005f702040515fe55`.
- English root and Japanese `/ja/` topology is accepted.
- GitHub Pages remains disabled until the D4 public-launch gate.
- Source JSDoc and site prose remain separate; traceable annotations are
  release-unassigned experimental work.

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
- [x] Keep the traceability experiment page local-only with independent `next`
      and `draft` metadata.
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

## D4a checklist

- [x] Accept an audience and terminology guide that separates astronomical
      meaning from the JavaScript contract.
- [x] Re-review all stable page families under the content guide.
- [x] Repair base-path and locale link failures and strengthen link checks.
- [x] Run a clean full verification and record the review outcome.

## D4a verification

- `.ai/CONTENT_GUIDE.md` defines the two intended reader profiles,
  searchable terminology, separate astronomical and JavaScript contracts,
  bilingual-content rules, example requirements, and internal-link rules.
- Start Here, Core Concepts, Guides, API Reference, Migration, and Development
  and Models were reviewed as page families in both locales. The pages that
  introduce calculations now state what the calculation represents, its
  principal inputs and results, and the code-level contract readers must
  preserve.
- All 49 semantic reference groups now require and render input/result,
  astronomical-context, and JavaScript-contract sections. All 20 result shapes
  retain bilingual descriptions and stable anchors.
- The English and Japanese home pages and Frames reference pages were inspected
  in the local production build at desktop width. Home-page actions resolve
  below `/orb.js-docs/`, Japanese actions stay below `/orb.js-docs/ja/`, and
  the expanded reference contracts render correctly.
- A clean `npm ci` followed by `npm run check` passes locally. It verifies 89
  generated HTML files, 6,589 internal links, 1,760 fragments, equal 44-page
  Pagefind indexes for both locales, 12 runnable examples, and production draft
  exclusion.
- The link check now resolves links from each generated page URL, rejects
  root-absolute paths outside the configured base, validates fragments, and
  rejects relative Japanese content links that escape the Japanese locale.
- Existing non-fatal Astro/Starlight Rolldown and default-404 warnings remain
  unchanged.

## D4b checklist

- [x] Lead the Kepler guide with orbital elements and the calculation of a
      position/velocity state.
- [x] Explain the classical elliptic Kepler equation separately from the
      universal-variable two-body propagator.
- [x] Record `propagateTwoBody()` as the planned next-version name without
      presenting it as part of the pinned 3.1.1 API.
- [x] Verify bilingual content, executable examples, links, and production
      output.

## D4b verification

- The English and Japanese guide now begins with orbital size/shape,
  orientation, and phase, then explains the elliptic equation
  `M = E - e * sin(E)` and the conversion into a Cartesian position/velocity
  state before introducing direct state propagation.
- The guide distinguishes the compatible `Orb.Kepler` calculation, the
  internal elliptic equation solve, structured state/element conversion, and
  universal-variable two-body propagation. It also states that 3.1.1 has no
  standalone public Kepler-equation solver.
- `propagateTwoBody()` is recorded as the planned next-version canonical name,
  while all stable metadata and executable code continue to use the real
  3.1.1 export `propagateKepler()`.
- A new orbital-element example executes against the pinned package and is
  embedded from the same source in both locales. The suite now runs 13
  examples.
- `npm run check` passes. The production build contains 89 HTML pages,
  Pagefind indexes 44 pages per locale, and link validation covers 6,619
  internal links and 1,790 fragments.
- The Japanese production guide was inspected at desktop width. The element
  table, calculation sequence, both code examples, version boundary, table of
  contents, and locale-preserving navigation render correctly.
- Existing non-fatal Astro/Starlight Rolldown and default-404 warnings remain
  unchanged.

## Next

Proceed to the remaining D4 public-release audit: audit the repository,
history, workflows, and `.ai/` records; make the repository public, enable
GitHub Pages, verify the deployed site, and only afterward add the orb.js link.
