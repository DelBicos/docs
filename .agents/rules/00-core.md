---
description: DelBicos docs core - goal, structure, conventions and governance
trigger: always_on
alwaysApply: true
---

# DelBicos docs - core

## Goal
- Teach clients and professionals how to use DelBicos, task by task, so they
  can do it alone without asking support.
- Be the single source the chatbot answers from (see `03-chatbot.md`). A fact
  that is not in the docs cannot be answered by the chatbot.
- Load instantly on a weak mobile connection. Every page is static HTML.

## Choice of stack
- Eleventy 3 was chosen because it outputs plain HTML with zero JavaScript by
  default, builds in well under a second, uses the same Node toolchain as the
  app and the API, and keeps content in Markdown that both people and the
  chatbot pipeline can read.
- Do not add a client-side framework (React, Vue, Svelte), a CSS framework or
  a docs theme package. Adding a dependency needs a reason that a few lines of
  template or CSS cannot cover, written in the PR.

## Structure (inside `site/`)
```
site/
  eleventy.config.js     # Eleventy configuration (filters, collections, folders)
  package.json
  src/
    index.md             # home: who the docs are for and where to start
    cliente/             # client guide: one folder, one page per task
    profissional/        # professional guide: one folder, one page per task
    conta/               # shared: account, becoming a professional, switching areas
    uso-de-ia.md         # how an LLM was used to build the docs; out of the chatbot index
    _includes/           # Nunjucks layouts and partials
    _data/               # global data (site.json: name, URLs)
    assets/              # CSS, images, favicon
```
- The URL is the folder path: `src/cliente/agendar-servico.md` is
  `/cliente/agendar-servico/`. File and folder names are lowercase Portuguese,
  words joined by hyphens, no accents.
- New top-level sections need a decision from the maintainers. Do not create
  folders outside the list above on your own.
- Images of a page live in `src/assets/img/<section>/`.

## Conventions
- UI text and content in Brazilian Portuguese. Code, comments and rules in
  English or Portuguese, consistent within a file.
- Layouts in Nunjucks (`.njk`). Pages in Markdown (`.md`). No inline styles and
  no `<script>` in pages.
- Configuration lives in `eleventy.config.js`; shared values (site name,
  URLs) in `src/_data/site.json`. Never hardcode the app or docs URL in a page.
- Files under 300 lines. A page that grows past that is two tasks: split it.
