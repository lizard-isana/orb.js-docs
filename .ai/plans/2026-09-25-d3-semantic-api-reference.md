# D3 semantic API reference

Status: complete

## Goal

Complete a bilingual semantic reference for every reviewed orb.js 3.1.1 API
identifier and significant result shape without copying shared concept or guide
prose into each export row.

## Representation

`api/reference/3.1.1/contracts.json` is the reviewed semantic layer. It groups
APIs that share one contract and records:

- English and Japanese titles and summaries;
- one or more representative signatures;
- applicable inputs, returns, defaults, units, frames/centers, time scales,
  models, corrections, validity, errors, mutability, aliases, relationships,
  examples, and version availability;
- selectors resolving to individual stable API IDs; and
- selectors for the significant result-shape IDs.

Every resolved API and result ID receives its own HTML anchor. Aliases share a
canonical contract rather than duplicating prose. The observable inventory
remains visible below the semantic contracts so readers can distinguish
runtime facts from reviewed meaning.

## Coverage gates

- Every one of the 306 observed export/member IDs is assigned exactly once.
- The seven package-internal/private member exceptions remain visible with
  their classification reasons and are not presented as public contracts.
- Every one of the 20 significant result shapes is assigned exactly once.
- A contract may only assign IDs to its declared reference page.
- English and Japanese pages render the same IDs, signatures, and contract
  fields with localized explanatory text.
- Each of the 12 reference page groups embeds or links a tested, fixed-input
  example appropriate to that surface.

## Work packages

1. Add the semantic contract schema/data, renderer, and exact coverage check.
2. Replace D0 reference placeholders with complete contracts and result shapes.
3. Add missing examples for compatibility, frames, geodesy, vocabulary, and
   Earth EPV00; reuse D2 examples for the other surfaces.
4. Verify anchors in built HTML, locale parity, examples, links, and search.
5. Record D3 completion and the D4 public-audit boundary in `.ai/STATUS.md`.

## Acceptance

- [x] All API and result-shape selectors resolve exactly once.
- [x] All public IDs have semantic contracts and built anchors in both locales.
- [x] Non-public exceptions remain explicitly classified with reasons.
- [x] All 12 reference page groups have tested example coverage.
- [x] A clean `npm ci` and `npm run check` pass.
- [x] `.ai/STATUS.md` records D3 verification and D4 remains unstarted.
