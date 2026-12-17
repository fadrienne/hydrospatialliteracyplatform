---
# Template: Article. See docs/templates/README.md.
output: "article-[ADD: short-name].html"
section: articles
title: "[ADD: article title]"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # optional: one sentence for search results and link previews
  og_image: ""      # optional: full https address of a share image
styles: _styles/article-hydrospatial-domain.css
nav:
  title: "Hydrospatial Literacy Platform"
  parent: {label: "Articles", href: articles.html}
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
[Article]{.cluster-tag tag="div"}

# [ADD: article title]

[[ADD: one or two sentences on what the article is about]]{.hero-summary tag="p"}

[By [ADD: author or authors] · [ADD: where it was first published, or Blog article]]{.meta tag="p"}
:::

:::: {.content tag="main"}
<!-- GUIDE: optional. Use this box only when the article was first published elsewhere. Delete it otherwise. -->
[[ADD: note on where and when this article first appeared, with a link]]{.source-note tag="p"}

[ADD: opening paragraph]

## [ADD: section heading]

[ADD: paragraph]

[ADD: paragraph]

## [ADD: section heading]

[ADD: paragraph]

<!-- GUIDE: optional. Delete the whole References block if the article has none. Keep {target="_blank" rel="noopener"} after every web link. -->
::: references
## References

- [[ADD: source]](ADD-ADDRESS){target="_blank" rel="noopener"}
:::

[[← All articles](articles.html) [Knowledge Cluster 1 →](cluster-1-foundations.html)]{.journey-nav tag="nav" aria-label="Back to articles"}
::::
