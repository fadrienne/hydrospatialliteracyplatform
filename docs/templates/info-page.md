---
# Template: Info page (like About, Contact, Privacy). See docs/templates/README.md.
output: "[ADD: file name, for example partners.html]"
section: home
title: "[ADD: page title]"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # optional: one sentence for search results and link previews
  og_image: ""      # optional: full https address of a share image
styles: _styles/contact-and-privacy.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
---

<!--
HOW TO FILL IN THIS TEMPLATE
1. Save a copy named after the page (for example cluster-2-seabed.md). See docs/templates/README.md.
2. Replace every [ADD: ...] with your text, removing the square brackets and "ADD:" too.
   Replace every ADD-ADDRESS with a page name (glossary.html#term-bathymetry) or a full web address (https://...).
3. Leave everything else as it is: lines that start with ::: , text in {curly brackets},
   and fixed labels such as [Common mistakes] draw the boxes and layout.
4. Copy a block to add another item (a list line, a question, a reference). Delete a block you do not need
   only where a GUIDE note says it is optional.
5. Delete these HOW TO and GUIDE notes before you send the file back.
Writing rules: docs/content-style.md (UK spelling, short sentences, no dashes for asides, Seychelles examples first).
-->

::: hero
# [ADD: page title]

[ADD: one sentence on what this page is for]
:::

:::: main
<!-- GUIDE: one block per section. The small label above the heading is optional; delete that line if not needed. Copy a block, and the divider line between blocks, to add a section. -->
::: section
[[ADD: small label, for example Get in touch]]{.section-label tag="p"}

## [ADD: section heading]

[ADD: paragraph]

- [ADD: list item]
- [ADD: list item]
:::

[]{.divider tag="hr"}

::: section
[[ADD: small label]]{.section-label tag="p"}

## [ADD: section heading]

[ADD: paragraph]
:::

<!-- GUIDE: optional highlighted note at the end. Delete it if not needed. -->
::: notify
[ADD: short note]
:::
::::
