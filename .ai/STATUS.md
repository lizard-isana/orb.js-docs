# Status

Updated: 2027-01-01

## 3.2.2 release checks · 2027-01-01

Verified the archive from eef2067 against both recorded hashes. The only
stdout change across 29 examples was the recorded package version.
Updated the observer warning and polar precession guidance in both languages.
The full manual check and public release gate passed against the candidate.
Keep the previous examples and evidence available for 3.2.1 readers.

## Sampled observations · 2026-12-28

The 3.2.1 example now uses two-part TT dates to compute days from J2000
inside the state interpolator. The 3.2.0 example stays archived. Both
guides cover precision, gap boundaries and emission coverage. Local
npm run check and check:public-release passed. The workaround applies to the published 3.2.1 runtime.

## Observer migration · 2026-12-28

Both observer guides explain the altitude-to-height key change and the
silent 0 km default. Local npm run check and check:public-release passed.
The runnable Rigel and ISS example lives in the separate orb.js supplement.

## 3.2 manual maintenance · 2026-12-28

Removed the planet task preview labels and added solar model selection and
sampled direction errors in both languages. Replayed all 12 rows against
the pinned 3.2.0 installation with the accuracy test from orb.js 30f7734.
Only sampled maxima are reported. No continuous accuracy bound was established.
Local npm run check and check:public-release passed. Chromium and WebKit
rendered both accuracy pages.

## 3.2.1 patch · 2026-12-28

Pinned the manual to the verified v3.2.1 archive from 708d41c. Preserved
3.2.0 examples and snapshots. Documented how to change planet options
after construction. The clean offline install, archive integrity, all 29
active examples, bilingual build and public release checks passed.
See [the artifact record](../api/snapshots/3.2.1/provenance.json).

## Current milestone

Maintenance of the bilingual 3.2 manual. See the
[release checklist](plans/2026-09-27-d5-3.2-manual-release.md#local-release-checklist).

## Established

- The GitHub repository is public with default branch `main`.
- MIT license is present.
- Runtime target is exactly `@lizard-isana/orb@3.2.0`. The historical 3.1.1 records remain intact.
- orb.js source tag `v3.1.1` resolves to
  `3681515d138661420295c2b005f702040515fe55`.
- English root and Japanese `/ja/` topology is accepted.
- GitHub Pages uses a verified production build from main.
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

## D5a navigation review, 2026-12-27

- The [navigation proposal](plans/2026-12-27-task-navigation.md) and
  [task index prototype](../TASKS.md) cover repository use before site
  changes. Existing routes, translations, inventory and version pins remain intact.
- A one-off check resolved 30 distinct public IDs in 20 task rows against
  the reviewed 3.1.1 inventory and checked their example paths, module
  imports and names. Eight literal search probes matched their intended
  examples. No independent reader or AI selection trial has run.
- `npm run check` passed. All 20 pinned examples ran, 18 preview examples
  remain pending, and Pagefind indexed 49 pages per locale. The build
  produced 99 HTML files. Existing build warnings were non-fatal.

## D5a modular navigation and maintenance trial, 2026-12-27

- The [decision](decisions/2026-12-27-modular-task-guides.md) replaces the
  hand-edited prototype. Six topic files describe 20 tasks and eight input
  categories. The site uses 18 guide examples and two reference examples.
  [TASKS.md](../TASKS.md) and [API.md](../API.md) follow 3.1.1 and cover
  299 public IDs including members. Existing page routes are preserved.
- Rehearsed on Node 24.14.1 with the 3.1.3 package tarball, SHA-256
  `58b5844b6b20ec07a3a8c39978ee2a0edd1999718649ebb321f5c533713d70df`.
  All 20 examples ran on both packages. Five stdout differences need
  interpretation. Positions, principal phases and Kepler elements changed
  numerically. Compatibility and reproducibility logs changed feature and
  package metadata. This comparison does not certify 3.1.3 documentation.
- In an isolated copy, adding one topic to satellite passes changed one
  definition and the task index. The reverse index stayed identical. The
  checker rejected unknown APIs, mismatched imports, empty Japanese text,
  duplicate IDs, stale Markdown and a preview API in the evidence mapping.
- Full check passed with 99 HTML pages, 49 searchable pages per locale,
  8,069 links and 2,172 fragments. Vite emitted existing non-fatal warnings.
  Chromium and WebKit at 390 and 1200 px in both languages reached the TLE
  pass example by input and reference, and two-body propagation by goal.
  Installation and Quick Start showed both target and evidence versions.
  The public-release check still rejects this private preview.

## D5a private 3.2.0-preview.1 comparison

Both consumers used the isolated orb.js build at
`3f819c42d549857217b442c1d1d2f5d7beb90947`, tarball SHA-256
`a17120c20f7ed69c0b21f4f3792b87086538737e139db053f7b82176fe7673d7`.
The preview remains private. No baseline pin or published inventory changed.

- Added four staged tasks, planet precision and correction guidance, a
  sampled-orbits guide in both languages and migration notes. Both repository
  indexes separate preview examples from evidence. The 3.2 expectation list
  includes the five interpolation and mean-model functions alongside
  `propagateTwoBody`. Only the alias pair requires identity metadata.
- The comparison tool previously skipped staged examples on a prerelease
  suffix. After correction, 20 baseline and 22 staged examples passed on the
  packed preview. Against 3.1.1 there were five changed outputs. Replaying
  the same examples on 3.1.3 isolated the prior lunar phases, Kepler timing
  and compatibility changes. Only positions and the version record changed
  between 3.1.3 and this preview.
- Full check passed with 101 HTML pages, 50 indexed per locale, 8,367 links
  and 2,242 fragments. Chromium and WebKit followed the mean-orbit and planet
  correction links in both languages at 390 and 1200 px. The public gate
  still rejects preview evidence.

## D5a private 3.2.0-preview.2 comparison

Grouped compact VSOP87A shipped in the local preview tarball with SHA-256
`c5b9084d535693c90b6651f83a553df9f9e9faa5a2e69b60bd4a950f5a0417dc`.
Both guides explain the mutable rows returned by the compact resolver.
The same 20 baseline and 22 staged examples passed, with the same five
output differences against 3.1.1. Full manual check passed with 101 pages,
8,367 links and 2,242 fragments. The evidence pin remains unchanged.

## D5a planetarium follow-up and 3.2.0 candidate, 2026-12-27

The [blind trial](3.2_PLANETARIUM_HANDOFF.md) prompted five additional
bilingual tasks, the adapter table, explicit observer configuration, links
between the guides and a [single-file build](../tools/offline/build.mjs).
The versioned 3.1.1 evidence and dependency pin are unchanged.

- Candidate 9116ce1, SHA-256
  `062ea54dfdd0636121da4b32aa6a2a06153476386104f6536fdfb9922d4f82f6`.
  On Node 24.14.1 the comparison passed all 20 baseline examples and 27
  staged scripts. The five stdout changes from 3.1.1 match the preceding trial.
- Full check passed with 101 pages, 8,499 links, 2,364 fragments and 50
  searchable pages per locale. No public release gate was enabled.
- With the candidate and esbuild 0.28.2, the Mars HTML opened over file URLs
  with zero HTTP(S) requests in Chromium 151, WebKit 26.5 and Firefox 153.
  Checked rendered HTML and CSS of nine routes per locale at 360, 390 and
  1,280 px in these engines. The review exposed horizontal overflow in
  reference signatures and field grids. After the CSS changes no tested page
  overflowed. These are headless layout checks, not physical device tests.

## D5c verification, 2026-12-27

The runtime was frozen at `cc04fe1acb73eb05a303f929865caf9ef90df062`.
The [provenance record](../api/snapshots/3.2.0/provenance.json) identifies
the local candidate bytes and intended publication coordinates. The tag
and registry publication remain separate release operations.

- Repeated D5a on the final archive before switching the pin. All 20
  historical and 27 staged examples ran. The same five stdout differences
  covered positions, lunar phases, Kepler, compatibility and the version record.
- The generated inventory matches the runtime handoff byte for byte.
  19 package entries, 22 modules, 216 exports and 96 members. Two internal
  vsop_target accessors moved from literal assignments to dynamic properties.
  Explicit classifications and getter/setter checks keep both identifiable.
- Reviewed 305 public and seven internal IDs, 24 result shapes, 54 groups,
  five packaged source hashes, 33 section mappings and six additive exports.
  Corrected short-table selection and the old Cartesian singularity note.
  Added the two reference examples to the 27 staged tasks for 29 active
  examples. Archived 3.1.1 records have no diff.
- Local Node 24.14.1 and isolated clean Node 22.24.0 (npm 10.9.9) builds
  passed `npm run check` and `npm run check:public-release`. 105 HTML files,
  9,063 links, 2,464 fragments, 52 indexed pages per language. The installed
  package matched the extracted archive. The provenance check rejected a
  deliberately unrelated ZIP. Existing Starlight directive and fallback 404
  warnings remain non-fatal.
- Checked 12 routes per language at 360, 390 and 1280 px, served locally under
  /orb.js-docs/. Chromium 151, WebKit 26.5 and Firefox 153 showed no page
  overflow or script errors. Pagefind returned the correct guide and reference
  for fitMeanElements in each language. Headless checks exclude physical
  devices and public hosting.

## D5d local editorial and publication review, 2026-12-27

- Reviewed the bilingual routes, example and link parity, new reference
  contracts and the 3.1 migration path against the frozen 3.2.0 package.
  Corrected the Japanese Observation constructor call and clarified the
  development pages. The full check and public release check passed again.
- All 104 localized routes loaded in Chromium, WebKit and Firefox under
  the intended base path. Checked the language, one page heading, overflow
  at 360, 390 and 1280 px, and localized Pagefind results. The historical
  fixtures page intentionally mentions the archived examples.
- Reviewed all 19 project records. Replaced the verbatim test request with
  a task summary and replaced sibling-only links with pinned references.
  No addresses were found in source files, historical file contents or
  commit messages. Public Git history would expose the original author
  address. Generated Pagefind scripts include upstream translator credits.
  The site archive excludes the project records and local review reports.

## D5d registry and CI preflight

The first fresh runner attempted to fetch the newly published package before
the tarball became available. The HTTP 404 was independent of engine warnings.
The locked undici 8.11.2 requires Node 22.19 or later. Use 22.24.0 for CI and
.nvmrc, matching the local clean build. This only changes the manual toolchain.
The standalone HTML example uses its own dependencies.

## D5d publication

The registry tarball matched the candidate and both hashes. A clean runner
installed the package and passed the manual checks at 5ac96f7 (52077471908).
After approval to retain the existing Git history, the repository became
public and GitHub Pages was enabled with Actions as the source. Only the
deploy job on pushes to main has Pages and OIDC write permissions.

## Next

Follow the linked D5d checklist. The previous proposal for independent
reader trials remains useful for editorial review.
