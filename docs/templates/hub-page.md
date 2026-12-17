---
# Template: Hub page (like Resources, Workbooks and Guides): a grid of link cards. See docs/templates/README.md.
output: "[ADD: file name]"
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
styles: _styles/workbook.css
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
<!-- GUIDE: optional badge. Delete the next line when the section is complete. -->
[Work in progress]{.wip-badge tag="div"}

# [ADD: page title]

[ADD: one sentence on what is collected here]
:::

:::::: main
[[ADD: small label above the cards, for example In development]]{.section-label tag="p"}

<!-- GUIDE: one card per linked page. The coloured bar on the left uses a cluster colour: var(--c1) to var(--c5).
Badges: [Work in progress]{.badge .badge-wip}. Copy a whole card, from :::: to ::::, to add one. -->
::::: grid
:::: {.card tag="a" href="ADD-ADDRESS"}
::: {.card-head style="border-left-color:var(--c1)"}
[[ADD: card title]]{.card-title tag="div"}
:::

::: card-body
[[ADD: one or two sentences on what the linked page offers]]{.card-desc tag="p"}

[[Work in progress]{.badge .badge-wip}]{.card-meta tag="div"}

[Open →]{.card-cta tag="span"}
:::
::::

:::: {.card tag="a" href="ADD-ADDRESS"}
::: {.card-head style="border-left-color:var(--c3)"}
[[ADD: card title]]{.card-title tag="div"}
:::

::: card-body
[[ADD: one or two sentences on what the linked page offers]]{.card-desc tag="p"}

[[Work in progress]{.badge .badge-wip}]{.card-meta tag="div"}

[Open →]{.card-cta tag="span"}
:::
::::
:::::
::::::
