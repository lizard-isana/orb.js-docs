# D0 implementation plan — repository and contract

Status: active

## Outcome

Produce a reproducible documentation project that can prove what the published
3.1.1 artifact exposes, distinguish observable facts from reviewed support
intent, and build a minimal bilingual site before large-scale authoring starts.

## Work packages

### 1. Repository foundation

- Add the short `AGENT.md` entrypoint and durable `.ai/` records.
- Pin Node, Astro, Starlight, TypeScript, and the exact orb.js package.
- Commit the npm lockfile and ignore only generated/cache output.
- Add a private-repository CI workflow; omit deployment.

### 2. Artifact provenance

- Record npm name/version, integrity and tarball URL.
- Record source repository, `v3.1.1`, and exact release commit.
- Verify the installed package and lockfile agree with the record.
- Keep local sibling source out of inventory and example resolution.

### 3. Observable inventory

- Read `package.json#exports` from the installed artifact.
- Import each explicit ESM entry and enumerate namespace exports.
- Expand packaged `/vsop87a/*` modules.
- Record files reachable through `/src/*` and `/dist/*` escape hatches.
- Inspect compatible root runtime values, public prototype methods, and UMD
  global shape without using source comments as documentation.
- Emit deterministic JSON; `check:inventory` fails on drift.

### 4. Reviewed contract

- Validate a JSON schema for provenance, generated facts, and reviewed entries.
- Review audience, exposure, and lifecycle independently.
- Assign stable IDs and record aliases, members, result shapes, reasons, and
  documentation targets.
- Complete root, `/time`, `/frames`, and `/vsop87a/*` vertical slices first,
  then cover every observed package export before D0 closes.

### 5. Minimal site and checks

- Configure root English and `/ja/` Starlight locales.
- Add one shared deterministic example, execute it, and embed it by raw import.
- Add build/content, internal-link, inventory, locale, provenance, and example
  commands.
- Confirm a production build excludes an intentional draft fixture.

## Completion criteria

D0 completes only when a clean `npm ci` followed by `npm run check` passes,
every observed export has reviewed classification, every public vertical-slice
entry has a page/anchor mapping, the bilingual minimal site builds, and CI
contains no deployment permission or workflow.
