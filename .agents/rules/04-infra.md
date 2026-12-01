---
description: Build, CI/CD, Azure hosting and the docs.delbicos.com.br domain
trigger: glob
globs: ".github/workflows/**, site/package.json, site/eleventy.config.js"
alwaysApply: false
---

# Infrastructure

## Build
- `npm ci` and `npm run build` inside `site/`. Output: `site/_site/` (never
  committed).
- Local preview: `npm start` inside `site/` (Eleventy dev server).

## CI/CD (`.github/workflows/deploy-docs-site.yml`)
- Pull requests to `main` that touch `site/**`: build only, as a check.
- Push to `main` that touches `site/**`: build and upload `site/_site/` to the
  `$web` container of the docs storage account, with `index.html` and
  `404.html` sent without cache so a deploy shows at once.
- One deploy at a time (`concurrency`), never cancelled halfway.
- Credential: secret `AZURE_DOCS_STORAGE_CONNECTION_STRING` in the
  DelBicos/docs repository. Never print it and never commit it.

## Hosting
- Azure Storage static website: account `stdelbicosdocs`, resource group
  `rg-delbicos` (Azure for Students subscription), index document
  `index.html`, error document `404.html`.
- Domain: `docs.delbicos.com.br` is a CNAME to the storage web endpoint,
  proxied by Cloudflare (orange cloud); `asverify.docs` (DNS only) proves the
  domain to Azure. Cloudflare provides HTTPS and caching.
- There is no staging site for the docs: pull request builds are the check,
  and `main` is production.
