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
- The build publishes a machine-readable index at `/chatbot/index.json`
  (`site/src/chatbot-index.11ty.js`): `{ version, site, pages }`, one entry
  per guide page with `url` (absolute), `title`, `description`, `audience`,
  `section`, `keywords`, `updated` and `text`, the plain text of the page (no
  HTML, no navigation). It reads the `conteudo` collection, never a
  hand-written list. The home and the 404 page are not in it.
- Pages about the documentation itself never enter the index. They set
  `chatbot: false` in the front matter, and the index template drops every
  page with that flag, whatever collection it is in. The page
  `/uso-de-ia/` (how an LLM was used to build the docs) is one of them: the
  chatbot must not quote it or answer from it.
- The backend (`src/services/bot/docsKnowledge.service.ts` and
  `docsSearch.rules.ts` in DelBicos/backend) downloads this index from
  `DOCS_INDEX_URL`, keeps it in memory for 10 minutes and keeps the last copy
  when the site is down. It answers usage questions from visitors and, when
  the assistant cannot act on the request, from signed-in people. It skips
  the guide index pages (`/cliente/`, `/profissional/`, `/conta/`).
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
