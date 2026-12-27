# Build navigation from versioned tasks

Accepted 2026-12-27 for D5a. See the [alternatives and selection trials](../plans/2026-12-27-task-navigation.md).

Start with the existing verified release. Exercise package changes separately
while the 3.2 runtime is in development. The [coordinated release decision](2026-09-27-coordinated-3.2-manual-release.md)
still governs publication and promotion of evidence.

- Each topic in [tasks/](../../tasks/) owns stable task IDs, bilingual labels,
  constraints, inputs, primary and supporting exports, and example paths.
  Additional topics link to the same task. Changing a title keeps the deep link.
- MDX owns the explanation and sequence. Astro renders the directory and
  embeds runnable files by task ID. Reviewed reference groups link back
  through primary IDs so a shared utility does not dominate the results.
- Repository indexes follow the evidence target. The preview resolves guide
  examples against the manual target. Its two reference-only examples still
  come from the evidence contracts. Installation instructions and preview
  notices use the targets directly.
- Keep generated Markdown in Git for offline readers. Build HTML locally or
  in CI. Avoid a separate AI manual and a custom page language, both of which
  would add another place to maintain numerical assumptions and translations.

## Release rehearsal

1. Run `npm run check` with the pinned dependency. Save the exact candidate
   checksum separately. With a trusted unpacked package containing
   `package.json`, run `npm run compare:examples -- /path/to/package --verbose`
   in this repository, passing the absolute package directory as the argument.
   This copies the candidate and examples into a temporary directory. It
   never installs packages or changes the pin. The candidate must be self-contained.
2. Review failed assertions and stdout changes separately. The latter include
   metadata, formatting and floating-point changes. Identical output cannot
   establish numerical accuracy. Compare affected contracts and fixtures.
3. For a candidate matching the target release, the command also executes
   staged examples, including the two-body alias check. Verify new-only tasks
   against the candidate before changing the evidence target. Retain the
   previous snapshot and examples when preparing the next set of contracts.
4. Follow D5c for the inventory, provenance and manual review. Reconcile
   archived example coverage with the new evidence before promotion. Regenerate
   both indexes, inspect the diff, then run the full checks and release gate.
