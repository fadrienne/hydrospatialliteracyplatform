---
# Template: Knowledge cluster main page (KC1-KC4). See docs/templates/README.md.
output: "[ADD: file name, for example cluster-2-seabed.html]"
section: clusters
title: "[ADD: cluster title, for example Seabed and Water Column]"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # optional: one sentence for search results and link previews
  og_image: ""      # optional: full https address of a share image
styles: "_styles/cluster-[ADD: cluster number 1-4].css"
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
[Knowledge Cluster [ADD: 1-4]]{.cluster-tag tag="div"}

# [ADD: cluster title]

[[ADD: one sentence saying what this cluster covers, max 30 words]]{.hero-summary tag="p"}

[Last reviewed [ADD: month and year, for example December 2026]]{.meta tag="p"}
:::

:::: {.content tag="main"}
<!-- GUIDE: summary box, no label. 100-150 words in plain English: what the cluster is and why it matters in Seychelles. -->
::: practice
[ADD: summary paragraph]
:::

<!-- GUIDE: the journey question for this stop, one question in italics. -->
*[ADD: journey question, for example What was actually measured, and how?]*

## What you will be able to do

<!-- GUIDE: 3-4 outcomes, max 15 words each, each starting with a verb (explain, identify, distinguish, compare, check, choose, record, describe, judge). -->
1. [ADD: outcome]
2. [ADD: outcome]
3. [ADD: outcome]
4. [ADD: outcome]

<!-- GUIDE: 3-4 core concept sections, 80-160 words each, paragraphs of 2-4 sentences. Link a glossary term the first time it appears, for example [bathymetry](glossary.html#term-bathymetry). -->
## [ADD: concept heading]

[ADD: paragraph]

[ADD: paragraph]

## [ADD: concept heading]

[ADD: paragraph]

## [ADD: concept heading]

[ADD: paragraph]

<!-- GUIDE: exactly one diagram. The SVG is drawn by hand with the site colours only; ask the platform team for help. Caption: one sentence, max 30 words. -->
::: {tag="figure"}
```{=html}
<svg viewBox="0 0 480 360" role="img" aria-label="[ADD: what the diagram shows, for screen readers]">
  <!-- diagram drawing goes here -->
</svg>
```

[[ADD: one-sentence caption]]{tag="figcaption"}
:::

<!-- GUIDE: 3-5 mistakes people actually make, max 25 words each, each followed by its consequence. -->
::: practice
[Common mistakes]{.practice-label tag="div"}

- [ADD: mistake and its consequence]
- [ADD: mistake and its consequence]
- [ADD: mistake and its consequence]
:::

## Check your understanding

<!-- GUIDE: 3-5 questions about a situation, not a definition. Answers max 50 words and explain why. Copy a whole block from ::: {tag="details"} to ::: to add a question. -->
::: {tag="details"}
[[ADD: question]]{tag="summary"}

[ADD: answer]
:::

::: {tag="details"}
[[ADD: question]]{tag="summary"}

[ADD: answer]
:::

::: {tag="details"}
[[ADD: question]]{tag="summary"}

[ADD: answer]
:::

<!-- GUIDE: 2-4 sentences describing a task on Seychelles data, then the matching workbook exercise (exercises.html#exercise-01 to -06). -->
::: practice
[Practice]{.practice-label tag="div"}

[ADD: practice task]

Use [[ADD: Workbook exercise 0N: name]](ADD-ADDRESS).
:::

<!-- GUIDE: 1-2 sentences listing what the practitioner details page covers. -->
::: practice
[Practitioner details]{.practice-label tag="div"}

[ADD: teaser]

[Open the practitioner details for Knowledge Cluster [ADD: 1-4] →](ADD-ADDRESS)
:::

<!-- GUIDE: links to related factsheets (factsheets.html#fs-...) and briefs (briefs.html#br-... or the brief page). -->
::: references
## Factsheets and briefs

- [[ADD: Factsheet: name]](ADD-ADDRESS)
- [[ADD: Brief: name]](ADD-ADDRESS)
:::

<!-- GUIDE: at least 4 references, authoritative sources first (IHO, IOC-UNESCO, EPSG, OGC, Seychelles bodies, peer-reviewed papers). Keep {target="_blank" rel="noopener"} after every web link. -->
::: references
## References

- [[ADD: source title]](ADD-ADDRESS){target="_blank" rel="noopener"}
- [[ADD: source title]](ADD-ADDRESS){target="_blank" rel="noopener"}
- [[ADD: source title]](ADD-ADDRESS){target="_blank" rel="noopener"}
- [[ADD: source title]](ADD-ADDRESS){target="_blank" rel="noopener"}
:::

<!-- GUIDE: the previous and next stops on the journey (KC1 -> KC2 -> KC3 -> KC4 -> PC). -->
[[← [ADD: previous cluster, for example Knowledge Cluster 1: Hydrospatial Foundations]](ADD-ADDRESS) [[ADD: next cluster] →](ADD-ADDRESS)]{.journey-nav tag="nav" aria-label="Practitioner journey"}
::::
