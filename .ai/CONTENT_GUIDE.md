# Public content guide

Status: accepted and active

## Audience and purpose

The site must work for at least three overlapping audiences:

- JavaScript developers who are not specialists in astronomical calculation;
- astronomers and astronomy users who are not specialists in JavaScript; and
- experienced users who need a precise, quickly scannable reference.

The site is not an astronomy textbook or a JavaScript tutorial. It must,
however, give readers enough context to recognize what an unfamiliar term is,
understand what role it has in the calculation, and search for the formal term
in an introductory text or another authoritative source.

## Searchable explanations

Use precise technical terms instead of replacing them with vague everyday
language. On first use in the relevant context:

- give the formal name and expand an abbreviation when that helps discovery;
- identify the category, such as a time scale, coordinate frame, origin,
  physical quantity, numerical model, correction, data format, or JavaScript
  type;
- state what the term controls or represents in this calculation;
- give the English term in Japanese prose when the Japanese rendering alone
  would be hard to search for; and
- distinguish a nearby concept when confusion would change the result.

Do not reproduce a theory or derivation merely to define a term. Link to a
shared concept page for background, but keep enough local explanation for the
reader to decide whether the page or API applies to the task.

The review test is: after reading the local explanation, can a reader who did
not know the term identify what to search for and why it matters here?

## Two contracts

Keep two kinds of information visibly separate.

The **astronomical contract** states:

- what is represented, calculated, converted, propagated, or searched;
- the astronomical meaning of every input and result;
- units, time scale, epoch or equinox, frame, center, and origin;
- the numerical model, corrections, omitted effects, and validity; and
- what the result does not establish.

The **JavaScript contract** states:

- the import path and whether the API is a function, class, instance, object,
  or constant;
- the signature, accepted JavaScript shapes, required and optional values,
  defaults, and return type;
- synchronous behavior, mutation or frozen/read-only behavior, errors, and
  aliases; and
- a minimal executable example using the exact documented package version.

Do not alternate between these contracts in one unexplained paragraph. Use
headings, tables, or separate sentences so a reader can see which question is
being answered.

## Page responsibilities

Orientation pages answer what orb.js does, which API surface to choose, what
must be installed, and where to begin.

Concept pages explain the orb.js representation model: API surfaces, time
values, frames and centers, units and states, models and corrections, and
accuracy/provenance. They define shared terms and invariants, not an
input-to-output procedure. Identifiers and data shapes are allowed, but
executable calculation examples belong in guides.

Guides begin with a calculation or programming task. They state the required
inputs, the produced result, the astronomical assumptions, and then executable
code. After an example, explain how to interpret its output. A public
calculation must not be taught only on a concept or reference page.

Reference pages begin with what the module is for and what its principal
inputs and results mean. Each entry presents purpose, inputs/results,
astronomical context, and JavaScript contract in that order. A reader must not
need to infer an API's purpose from its signature.

Migration pages distinguish packaging and JavaScript changes from changes in
astronomical meaning or numerical results.

Development pages may assume repository familiarity, but still expand project
terms that are not ordinary JavaScript vocabulary.

## Examples and terminology

- Name the two public calculation routes by responsibility: **Integrated API
  (`Orb.*`)** and **Module API (subpaths)**; in Japanese, **統合API
  （`Orb.*`）** and **モジュールAPI（サブパス）**.
- The integrated API assembles a supported task path and handles its documented
  models, time processing, coordinate conventions, units, and recognized
  conversions. The module API exposes stages for the caller to combine and
  makes the caller responsible for their consistency.
- Do not present these routes as simple versus accurate, old versus new, or
  beginner versus expert. Accuracy depends on the selected model, data,
  corrections, input quality, validity range, and tolerance.
- Reserve **compatible** for lifecycle and backward-compatibility statements,
  and **structured** for the shape of a value or result. Do not use either as
  the public name of an API route.
- Introduce code examples with the task and input meaning, not just the API
  name.
- Explain important output fields and units after the example.
- Keep formal tokens and identifiers in code formatting; explain their domain
  meaning in prose.
- Do not use `accurate`, `apparent`, `position`, `time`, or `coordinate`
  without qualifying the model or meaning when alternatives matter.
- Do not imply that more coefficient data adds corrections that the algorithm
  does not perform.
- Do not treat TLE/OMM mean elements as instantaneous osculating elements, or
  B* as a physical ballistic coefficient.

## English and Japanese

English and Japanese pages must describe the same task, assumptions, inputs,
outputs, and cautions. Japanese should be natural technical Japanese, not a
word-for-word rendering of English. Use established Japanese astronomical
terms, with the searchable English term or token where useful. Keep JavaScript
terms in English only when that is the established form; otherwise explain
them in Japanese.

Every internal content link from a Japanese page must target the Japanese
counterpart unless it is an explicit, labelled language fallback. Do not link
stable content to a draft.

## Links

- Internal links must work under the configured GitHub Pages base path, not
  only at the domain root or local dev server.
- Prefer document-relative links in content and frontmatter actions.
- Preserve the current locale in navigation and cross-references.
- Link text should identify the destination or concept; avoid bare "here".
- The production check must resolve relative links, reject root-absolute links
  outside the configured base, verify fragments, and detect accidental
  Japanese-to-English content links.

## Maintaining a task

1. Add one runnable file per target under `examples/<version>/`. Keep
   unchanged copies byte-identical. Give a changed example a distinct path
   and declare its override under `versions` as in [two-body](../tasks/orbits.json).
   A version set to `null` omits a task unavailable in that release.
2. Add the task to one [topic](../tasks/). Set a stable ID, page slug, input
   keys, bilingual title and boundary note. Use public export IDs for
   `primary` and `related`. Use `also` for additional topics. A reference-only
   task points to the contract group's anchor. Register new topics and input
   names in [catalog.mjs](../tasks/catalog.mjs).
3. Place `<TaskExample id="passes" />` with the appropriate ID once in each
   locale's guide. Explain the input and interpret the output in MDX. Keep
   page-level API metadata for additional symbols discussed in the prose.
   The [events guide](../src/content/docs/guides/events.mdx) has multiple examples.
4. Run `npm run tasks`, inspect the generated Markdown and run `npm run check`.
   Review the two languages for equivalent meaning, units, model limits and
   time scales. Automated checks verify structure and imports only for these
   annotations. Follow the [release rehearsal](decisions/2026-12-27-modular-task-guides.md)
   for a version change.
