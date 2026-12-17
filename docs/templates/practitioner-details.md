---
# Template: Practitioner details page (one per cluster). See docs/templates/README.md.
output: "[ADD: file name, for example cluster-2-seabed-practitioner.html]"
section: clusters
title: "[ADD: cluster title]: Practitioner details"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # optional: one sentence for search results and link previews
  og_image: ""      # optional: full https address of a share image
styles: "_styles/cluster-[ADD: cluster number 1-5, same as its cluster page].css"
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
<!-- GUIDE: for PC write "Practical Cluster · Practitioner details". -->
[Knowledge Cluster [ADD: 1-4] · Practitioner details]{.cluster-tag tag="div"}

# [ADD: cluster title]: practitioner details

[[ADD: one sentence listing the technical topics on this page]]{.hero-summary tag="p"}

[Last reviewed [ADD: month and year]]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
[Who this page is for]{.practice-label tag="div"}

[ADD: the roles this page is written for, for example GIS officers, surveyors and analysts in Seychelles]

New to this topic? Start with the [[ADD: Knowledge Cluster N overview]](ADD-ADDRESS).
:::

<!-- GUIDE: 4-6 technical sections. This page instructs: rules, parameters, numbered steps and "do not" statements are welcome. -->
## [ADD: technical section heading]

[ADD: paragraph]

## [ADD: technical section heading]

1. [ADD: step or option]
2. [ADD: step or option]
3. [ADD: step or option]

## [ADD: technical section heading]

[ADD: paragraph]

## [ADD: technical section heading]

[ADD: paragraph]

<!-- GUIDE: one worked example with real numbers or a real Seychelles case. -->
::: practice
[Worked example]{.practice-label tag="div"}

[ADD: worked example]
:::

::: practice
[Checklist]{.practice-label tag="div"}

- [ADD: checklist item]
- [ADD: checklist item]
- [ADD: checklist item]
- [ADD: checklist item]
:::

::: practice
[Apply it]{.practice-label tag="div"}

Record your work in [[ADD: Workbook exercise 0N: name]](ADD-ADDRESS).
:::

<!-- GUIDE: standards and authoritative sources. Keep {target="_blank" rel="noopener"} after every web link. -->
::: references
## Standards and references

- [[ADD: standard or source title]](ADD-ADDRESS){target="_blank" rel="noopener"}
- [[ADD: standard or source title]](ADD-ADDRESS){target="_blank" rel="noopener"}
- [[ADD: standard or source title]](ADD-ADDRESS){target="_blank" rel="noopener"}
:::

[[← Back to Knowledge Cluster [ADD: 1-4]](ADD-ADDRESS) [Practitioner guides →](practitioner-guides.html)]{.journey-nav tag="nav" aria-label="Back to cluster"}
::::
