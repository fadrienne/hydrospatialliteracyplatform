---
# Template: Brief. See docs/templates/README.md.
output: "brief-[ADD: short-name].html"
section: briefs
title: "[ADD: brief title]"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # optional: one sentence for search results and link previews
  og_image: ""      # optional: full https address of a share image
styles: _styles/article-and-brief.css
nav:
  title: "Hydrospatial Literacy Platform"
  parent: {label: "Briefs", href: briefs.html}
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
[Brief]{.cluster-tag tag="div"}

# [ADD: brief title]

[[ADD: one sentence on the issue and why it matters for Seychelles]]{.hero-summary tag="p"}

[By [ADD: author] · Last reviewed [ADD: month and year]]{.meta tag="p"}
:::

:::: {.content tag="main"}
<!-- GUIDE: 3-5 key messages a busy reader can act on, one sentence each. -->
::: practice
[Key messages]{.practice-label tag="div"}

- [ADD: key message]
- [ADD: key message]
- [ADD: key message]
:::

## The situation

[ADD: paragraph with the facts, each backed by a reference below]

## [ADD: Why it matters, or the main problem]

[ADD: paragraph]

<!-- GUIDE: optional list without bullets. Delete it if not needed. -->
::: {.plain tag="ul"}
- [ADD: point]
- [ADD: point]
:::

## [ADD: The challenge, or what fair practice looks like]

[ADD: paragraph]

## What could help

The author recommends:

1. **[ADD: recommendation in a few words].** [ADD: one or two sentences]
2. **[ADD: recommendation in a few words].** [ADD: one or two sentences]
3. **[ADD: recommendation in a few words].** [ADD: one or two sentences]

<!-- GUIDE: point the reader to the cluster or workbook exercise that helps them use this brief. -->
::: practice
[Use this brief]{.practice-label tag="div"}

[ADD: one or two sentences with links to the matching cluster and exercise]
:::

<!-- GUIDE: every fact in the brief needs a source here. Keep {target="_blank" rel="noopener"} after every web link. -->
::: references
## References

- [[ADD: author (year). Title]](ADD-ADDRESS){target="_blank" rel="noopener"}
- [[ADD: author (year). Title]](ADD-ADDRESS){target="_blank" rel="noopener"}
:::

[[← All briefs](briefs.html) [Workbooks →](exercises.html)]{.journey-nav tag="nav" aria-label="Back to briefs"}
::::
