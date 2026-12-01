---
description: Look and feel of the docs site - classic documentation layout, components, accessibility and performance
trigger: glob
globs: "site/src/_includes/**, site/src/assets/**"
alwaysApply: false
---

# Design

## Reference
The site follows the classic documentation look of the Python 2.7 and
Beautiful Soup 4 docs (Sphinx "classic" theme), in DelBicos colors:

- A **navigation bar** at the top in the brand blue: breadcrumb on the left
  (`Documentação do DelBicos » Cliente » Como agendar um serviço`), fixed
  links on the right ("Abrir o DelBicos", and later "anterior" and
  "próxima"). The same bar repeats at the bottom of long pages.
- A **sidebar** on the left with a light background: logo, the table of
  contents of the current guide, links to the other guide and to the shared
  account pages, and the search box when search exists.
- A **wide reading column** on white, serif body text, generous line height.
- **Headings** in sans-serif, brand color, on a light band with a bottom
  border.
- **Code and literal text** in monospace on a light green-gray block with a
  colored left border.
- **Admonitions** as framed boxes with a bold title: `nota` (blue) and
  `aviso` (orange). Markup:
  `<div class="admonition nota"><p class="admonition-title">Nota</p>...</div>`.
- A small centered **footer** with the update date.
- Dense and textual, no hero images, no cards, no animations. It should feel
  like reading a manual, not a landing page.

## Implementation
- One stylesheet: `src/assets/docs.css`. Every color, font and width is a CSS
  variable at the top of the file; the rest of the file only uses variables.
- Dark mode through `prefers-color-scheme`, by overriding the variables.
- Layout with flexbox; under 760px the sidebar goes below the content.
- Screenshots of the app: PNG or WebP, at most 1200px wide and 150 KB, with
  `alt` text that says what the screen shows, and `width` and `height` set.

## Accessibility
- One `h1` per page (the title), headings in order, no skipped levels.
- A "Pular para o conteúdo" link, landmarks (`nav`, `main`, `aside`,
  `footer`) and `aria-current` on the current page in menus.
- Text contrast at least 4.5:1 in both themes. Never convey meaning by color
  only.

## Performance budget
- No JavaScript, except a search script loaded only on demand, if search is
  added.
- A page with its CSS under 50 KB before images and fonts.
- Fonts: the project font, Afacad, self-hosted in `src/assets/fonts/`
  (SIL Open Font License), Latin subset, Regular and Bold only, loaded with
  `font-display: swap`. It is used for headings, menus and bars; the reading
  text stays in a system serif, as in the classic docs. No other web fonts
  and no font CDN.
