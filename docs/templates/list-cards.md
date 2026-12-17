<!--
TEMPLATE: cards for the four card list pages (Articles, Briefs, Factsheets, Practitioner Guides).
These pages already exist. To add an item, copy ONE card below, from its first ::::: line to its
last ::::: line, and paste it into the list in the right page file:
  docs/pages/articles/articles.md             (Article card)
  docs/pages/briefs/briefs.md                 (Brief card)
  docs/pages/workbooks/factsheets.md          (Factsheet card)
  docs/pages/workbooks/practitioner-guides.md (Practitioner guide card)
Paste it after the last card in that list, with one empty line before and after.

Cluster links: use these exactly, separated by a space.
  [KC1 Foundations](cluster-1-foundations.html){.pg-cluster .c1}
  [KC2 Seabed](cluster-2-seabed.html){.pg-cluster .c2}
  [KC3 Data Quality](cluster-3-data-quality.html){.pg-cluster .c3}
  [KC4 MSDI](cluster-4-msdi.html){.pg-cluster .c4}
  [PC Decisions](cluster-5-decisions.html){.pg-cluster .c5}
-->

<!--
HOW TO FILL IN THIS TEMPLATE (entries for an existing page)
1. Copy the block you need into the page file named at the top of this file. See docs/templates/README.md.
2. Replace every [ADD: ...] with your text, removing the square brackets and "ADD:" too.
   Replace every ADD-ADDRESS with a page name (glossary.html#term-bathymetry) or a full web address (https://...).
3. Leave everything else as it is: lines that start with ::: , text in {curly brackets},
   and fixed labels such as [Common mistakes] draw the boxes and layout.
4. Copy a block to add another item (a list line, a question, a reference). Delete a block you do not need
   only where a GUIDE note says it is optional.
5. Delete these HOW TO and GUIDE notes before you send the file back.
Writing rules: docs/content-style.md (UK spelling, short sentences, no dashes for asides, Seychelles examples first).
-->

<!-- ===== ARTICLE CARD (articles.md) ===== -->
::::: pg-card
::: pg-head
[[[ADD: article title]](ADD-ADDRESS)]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Published]{.pg-label tag="span"}

[[ADD: authors, where and when it was published]]{.pg-text tag="p"}
:::

::: pg-section
[Covers]{.pg-label tag="span"}

[[ADD: one sentence on what the article covers]]{.pg-text tag="p"}
:::

::: pg-section
[Related clusters]{.pg-label tag="span"}

[[ADD: one or more cluster links from the list at the top]]{.pg-meta tag="div"}
:::

::: pg-section
[[Read the article](ADD-ADDRESS){.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::

<!-- ===== BRIEF CARD (briefs.md) and FACTSHEET CARD (factsheets.md) =====
GUIDE: the id after # is the anchor other pages link to. Briefs start with br-, factsheets with fs-,
for example #br-coastal-erosion. Never change an existing one.
For a planned item, keep the title as plain text and keep the "In development" status line.
Once it is published, make the title a link, like [[Title](brief-page.html)]{.pg-title tag="div"},
and use the "Read the brief" status line instead. Delete the status line you do not use. -->
::::: {#[ADD: br- or fs- anchor] .pg-card}
::: pg-head
[[ADD: title]]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Covers]{.pg-label tag="span"}

[[ADD: one sentence on what it covers]]{.pg-text tag="p"}
:::

::: pg-section
[Useful for]{.pg-label tag="span"}

[[ADD: who it is for]]{.pg-text tag="p"}
:::

::: pg-section
[Draws on]{.pg-label tag="span"}

[[ADD: one or more cluster links from the list at the top]]{.pg-meta tag="div"}
:::

::: pg-section
[Status]{.pg-label tag="span"}

[[In development]{.pg-ex}]{.pg-tags tag="div"}
[[Read the brief](ADD-ADDRESS){.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::

<!-- ===== PRACTITIONER GUIDE CARD (practitioner-guides.md) ===== -->
::::: pg-card
::: pg-head
[[ADD: role, for example Marine Spatial Planner]]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Role context]{.pg-label tag="span"}

[[ADD: what the role does and the laws or instruments it works under]]{.pg-text tag="p"}
:::

::: pg-section
[Core hydrospatial questions]{.pg-label tag="span"}

[[ADD: two or three questions this role asks of the data]]{.pg-text tag="p"}
:::

::: pg-section
[Start at]{.pg-label tag="span"}

[[ADD: one cluster link from the list at the top]]{.pg-meta tag="div"}
:::

::: pg-section
[Priority clusters]{.pg-label tag="span"}

[[ADD: cluster links from the list at the top]]{.pg-meta tag="div"}
:::

::: pg-section
[Practitioner details]{.pg-label tag="span"}

[[KC1 practitioner details](cluster-1-foundations-practitioner.html){.pg-ex} [ADD: more practitioner detail links in the same form]]{.pg-tags tag="div"}
:::
::::
:::::
