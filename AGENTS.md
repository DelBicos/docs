# DelBicos docs - core rules

This repository holds two things:

1. The course deliverables (PDFs in `semester*/`, `RF_RNF.pdf`, `assets/`).
   They are archived material: never edit, move or rename them.
2. The browsable documentation site, in `site/`, published at
   https://docs.delbicos.com.br (Azure Storage static website behind Cloudflare).

The site teaches people how to use DelBicos. It has one guide for clients and
one for professionals, plus the shared parts (account, becoming a professional,
switching between the two areas). Its pages are also the knowledge base of the
DelBicos chatbot.

Stack: Eleventy 3 (static site generator), Markdown pages with YAML front
matter, Nunjucks layouts, plain CSS. No client-side framework. Package manager:
npm, run inside `site/`.

## Rules
Detailed rules live in `.agents/rules/`. Read the ones that match the task:

- `00-core.md`: goal, structure, conventions and governance.
- `01-content.md`: audiences, page structure, writing style, front matter.
- `02-design.md`: the classic documentation look, components, accessibility
  and performance budget.
- `03-chatbot.md`: how pages feed the chatbot.
- `04-infra.md`: build, CI/CD, Azure and the domain.

## Before you finish
Run `npm run build` in `site/`. It must finish without errors or warnings.

## Governance (non-negotiable)
- Humans maintain these rules. Never create, edit, move or delete `AGENTS.md`,
  `CLAUDE.md` or `.agents/**` unless the user says the task is rules
  maintenance.
- If a request conflicts with these rules, name the rule and ask.
- Never commit secrets or local artifacts (`.env*`, keys, tokens, logs,
  `site/node_modules/`, `site/_site/`). Stage files by explicit path.
