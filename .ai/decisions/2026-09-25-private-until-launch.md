# Keep the documentation repository private until launch

Date: 2026-09-25

Status: accepted

## Decision

Develop the site in the private `orb.js-docs` repository through D3. Do not add
or enable GitHub Pages deployment during that period. Local development is the
preview mechanism, while pull requests run non-deploying production checks.

At D4:

1. audit Git history, Actions, generated artifacts, and `.ai/` records for
   secrets and material that should not be published;
2. make the repository public;
3. add or enable the GitHub Pages deployment workflow;
4. verify the production URL, links, search, locales, and draft exclusion; and
5. add the documentation link to orb.js.

## Rationale

There is one maintainer and no current need for hosted review environments.
This keeps setup small while the content contract is still being established.
The static architecture remains portable if Cloudflare Pages or another
preview host becomes useful later.
