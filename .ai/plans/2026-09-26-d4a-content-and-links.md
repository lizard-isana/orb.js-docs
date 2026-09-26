# D4a content and link review

Status: complete

## Goal

Revise the completed D0-D3 site so readers can distinguish astronomical
meaning from the JavaScript contract, and make every production internal link
base-path-safe and locale-correct before public-release work begins.

## Work packages

1. Record the audience, searchable-terminology, two-contract, translation,
   example, and link rules in `.ai/CONTENT_GUIDE.md`.
2. Review orientation and concept pages for a clear explanation of what orb.js
   calculates and how its domain concepts map to code.
3. Review guides for explicit tasks, inputs, results, assumptions, and output
   interpretation.
4. Review reference introductions and render semantic contracts in separate
   purpose, input/result, astronomical-context, and JavaScript sections.
5. Review migration and development pages for stale milestone language,
   unexplained project terminology, and locale parity.
6. Fix root/base-path and cross-locale links, then strengthen the production
   link checker so these failures cannot recur.
7. Run the full clean verification and record the completed audit in
   `.ai/STATUS.md`.

## Acceptance

- [x] The public content guide is part of the required contributor reading.
- [x] Every stable page family has been reviewed under the new guide.
- [x] Reference contracts visually separate domain meaning from code behavior.
- [x] English and Japanese top-page actions work under `/orb.js-docs/` and
      stay in the selected locale.
- [x] Link checks resolve relative links, enforce the base path, validate
      fragments, and reject accidental Japanese-to-English content links.
- [x] A clean `npm ci` followed by `npm run check` passes.
