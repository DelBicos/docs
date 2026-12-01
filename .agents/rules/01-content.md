---
description: Content of the docs - audiences, page structure, writing style and front matter
trigger: glob
globs: "site/src/**/*.md"
alwaysApply: false
---

# Content

## Audiences
- **Cliente** (`src/cliente/`): someone who hires a service. Covers finding a
  service or professional, booking, paying, the chat, tracking the
  professional on the way, reviewing, cancelling and rescheduling, favorites,
  addresses and support tickets.
- **Profissional** (`src/profissional/`): someone who offers services. Covers
  the professional profile, services and prices, availability and service
  area, accepting and managing bookings, travel and check-in on site,
  location consent (LGPD), earnings and reviews.
- **Shared** (`src/conta/`): creating an account, verifying the email,
  signing in, two-step verification, password reset, profile data, deleting
  the account, **becoming a professional** and **switching between the client
  and professional areas**. Both guides link here instead of repeating it.
- Every page declares one audience. A page that would need "if you are a
  client... if you are a professional..." is two pages.

## One page, one task
- A page answers one question a person would ask, named as the task:
  "Como agendar um serviço", "Como definir sua área de atendimento".
- Order inside a page:
  1. One sentence saying what the page lets the person do.
  2. What they need before starting (account type, data, permissions), if any.
  3. Numbered steps, one action per step, naming the exact button or screen
     text in **bold** as it appears in the app.
  4. What happens next (the result the person will see).
  5. Problems and fixes, only the real ones, as short question and answer.
- Write the flow the app actually has. Before writing a step, check the screen
  in the app (DelBicos/frontend) or ask. Never describe a feature that is
  planned but not shipped.
- Web and mobile differences go in a short note on the step where they differ.

## Writing style
- Brazilian Portuguese, second person ("você"), present tense, short
  sentences, plain words. No jargon (API, token, backend) in user pages.
- Button and screen names exactly as in the app, in bold.
- Links: descriptive text ("veja como trocar de área"), never "clique aqui".
- Notes and warnings use the admonition blocks from `02-design.md`, at most
  two per page.

## Front matter (required on every page)
```yaml
---
layout: base.njk
title: Como agendar um serviço            # the task, as a question or action
description: Escolha o serviço, o horário e o endereço e confirme o pedido.  # one sentence
audience: cliente                          # cliente | profissional | todos
section: agendamentos                      # group inside the guide (menu and chatbot)
order: 20                                  # position in the menu, steps of 10
keywords: [marcar horário, contratar, pedir serviço]  # words people use for this task
updated: 2026-12-01                        # date the steps were last checked in the app
---
```
- `description` and `keywords` are read by the chatbot: write them the way a
  person would ask, not the way the code names things.
- Update `updated` whenever the steps are rechecked against the app.
- Optional `chatbot: false` keeps a page out of the chatbot index. Use it only
  for pages about the documentation itself (such as `/uso-de-ia/`), never for
  a usage guide (see `03-chatbot.md`).
