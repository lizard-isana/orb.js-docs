# D1 implementation plan — information architecture and site shell

Status: complete

## Outcome

Turn the D0 technical vertical slice into a stable, bilingual documentation
shell whose navigation and metadata can accept D2 content without changing the
project's basic routes or publication rules.

## Work packages

### 1. Shared content contract

- Require every content page to declare its runtime target, API version,
  content type, translation status, and referenced API IDs where applicable.
- Keep `draft` independent from runtime target metadata.
- Validate stable pages against `api/targets/stable.json`.
- Compare shared technical metadata across English/Japanese counterparts.

### 2. Information architecture

- Create stable landing routes for Start Here, Core Concepts, Guides, API
  Reference, Migration, and Development and Models.
- Keep English at the root and mirror routes below `/ja/`.
- Give learning-path groups explicit manual order.
- Use generated facts only inside reference indexes, not as prose.

### 3. Stable identity and source links

- Display the documented version in the site title and on a dedicated version
  page.
- Enable repository edit links for authored pages.
- Link the source tag, exact commit, npm package, and documentation repository.
- Keep deployment disabled while the repository is private.

### 4. Search, navigation, and build checks

- Keep Starlight Pagefind search enabled and verify its production artifacts.
- Verify every configured sidebar route and built internal link.
- Verify locale topology and shared contract tokens.
- Verify the traceability experiment draft remains absent from production
  routes and search.

## Completion criteria

D1 completes when the stable top-level page tree exists in both languages,
navigation order is deliberate, every page satisfies the shared metadata
contract, stable version/source identity is visible, production search and
links are verified, drafts remain local-only, and a clean `npm run check`
passes without a deployment workflow.
