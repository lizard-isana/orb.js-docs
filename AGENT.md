# orb.js documentation agent guide

This repository owns the public documentation site for orb.js. Start here,
then follow the durable records under `.ai/`.

## Answering usage questions

Start with [TASKS.md](TASKS.md) to match inputs and desired outputs to an
example or [API.md](API.md) to look up a symbol. Check the consumer's version. Follow the example imports, then
look up the relevant selectors in `api/reference/<version>/contracts.json`.
The generated inventory and public classification live in `api/snapshots/<version>/`.
Distinguish examples verified for the evidence version from preview-only names.

## Current target

- Manual target: 3.2.2 stable, validated for coordinated release (`api/targets/manual.json`)
- Executable evidence: `@lizard-isana/orb@3.2.2` (`api/targets/evidence.json`)
- Site stack: Astro and Starlight on Node 22.19 or later
- Default locale: English at `/`
- Japanese locale: `/ja/`, using the same page slugs
- Hosting: GitHub Pages at https://lizard-isana.github.io/orb.js-docs/

## Read before changing the project

1. `.ai/README.md`
2. `.ai/ARCHITECTURE.md`
3. `.ai/CONTENT_GUIDE.md`
4. `.ai/STATUS.md`
5. The active plan in `.ai/plans/`

## Repository boundaries

- `orb.js` owns runtime code, release contracts, source JSDoc conventions,
  package metadata, and package-local migration records.
- This repository owns navigation, explanatory prose, translations,
  version-pinned examples, API snapshots, and the documentation build.
- Do not generate reference prose from orb.js source comments.
- Treat `@orbContract traceable` as release-unassigned experimental work, not
  a 3.2.2 input.

## Working rules

- Keep the orb.js dependency pinned exactly; never use `latest` in CI.
- Generate observable package facts, then review classifications separately.
- Store runnable examples once under `examples/<version>/`; embed those same
  files in MDX with `TaskExample`. Edit `tasks/` and run `npm run tasks` to
  regenerate both repository indexes. See `.ai/CONTENT_GUIDE.md`.
- Keep units, frames, centers, time scales, defaults, and omitted corrections
  explicit in technical content.
- Introduce specialist terms with enough context to identify what they are and
  to search for them elsewhere. Keep astronomical meaning separate from the
  JavaScript calling contract.
- `draft: true` controls publication only. It does not identify a target API
  version.
- Production builds must exclude drafts. Do not link stable pages to drafts.
- Preserve English/Japanese slug parity or record an explicit fallback.
- Deploy only verified builds from main. Keep deployment permissions out of pull requests.

## Commands

```sh
npm run dev
npm run build
npm run check
npm run check:public-release
npm run inventory
npm run check:inventory
npm run test:examples
```

Update `.ai/STATUS.md` when a milestone or verification state changes. Record
new cross-cutting decisions in `.ai/decisions/` rather than expanding this
file into a work log.
