---
description: How the docs feed the DelBicos chatbot
trigger: model_decision
alwaysApply: false
---

# Chatbot

The DelBicos chatbot (backend `src/services/bot` and the `nlp-service`) uses the
docs as its knowledge base for "how do I..." questions. The docs are the
source; the chatbot never holds its own copy of help text.

## Contract
- The build will publish a machine-readable index at `/chatbot/index.json`:
  one entry per page with `url`, `title`, `description`, `audience`,
  `section`, `keywords`, `updated` and the plain text of the page (no HTML,
  no navigation). This file does not exist yet; when it is added, it is an
  Eleventy template in `src/` that reads the page collection, never a
  hand-written list.
- Front matter fields are the contract. Renaming or removing one breaks the
  chatbot: change it only together with the chatbot code, in coordinated PRs.
- The chatbot answers with a short summary and the link to the page. Pages
  must therefore make sense when someone lands on them directly.

## Writing for the chatbot
- `description`: one sentence that answers the task on its own.
- `keywords`: the words people actually type, including informal ones and
  common misspellings, not internal names.
- One task per page (see `01-content.md`), so one question maps to one URL.
- `audience` lets the chatbot answer a client and a professional differently:
  keep it accurate.
