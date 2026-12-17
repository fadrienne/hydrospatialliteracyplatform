---
# Source for factsheets.html. Edit this file, then rebuild the page (see docs/README.md).
output: factsheets.html
section: workbooks
title: "Factsheets"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: unless-hash
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/factsheets.css
nav:
  title: "Factsheets"
  parent: {label: "Workbooks and Guides", href: workbook.html}
footer: standard
converted_from: factsheets.html (commit 9b51461, 17/12/2026)
---

::: hero
[Work in progress]{.wip-badge tag="div"}

# Factsheets

Concise two-page reference sheets on key [hydrospatial](glossary.html#term-hydrospatial) concepts, data sources and standards relevant to Seychelles governance contexts.
:::

[**These factsheets are in development.** The topics below are planned; each sheet will be published here once it has been reviewed.]{.wip-notice tag="div"}

::::::: main
:::::: persona-guides
::::: {#fs-reference-surfaces .pg-card}
::: pg-head
[Depth and reference surfaces]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Covers]{.pg-label tag="span"}

[Chart datum, mean sea level, the geoid and the ellipsoid; why the same seabed can have different depths; how to state which surface a value uses.]{.pg-text tag="p"}
:::

::: pg-section
[Useful for]{.pg-label tag="span"}

[Anyone reading charts, tide tables or bathymetry grids.]{.pg-text tag="p"}
:::

::: pg-section
[Draws on]{.pg-label tag="span"}

[[KC1 Foundations](cluster-1-foundations.html){.pg-cluster .c1}]{.pg-meta tag="div"}
:::

::: pg-section
[Status]{.pg-label tag="span"}

[[In development]{.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::

::::: {#fs-coordinate-systems .pg-card}
::: pg-head
[Coordinate reference systems in Seychelles]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Covers]{.pg-label tag="span"}

[WGS 84 and UTM zones 38 to 40 South; when to use geographic or projected coordinates; checking a layer before an overlay.]{.pg-text tag="p"}
:::

::: pg-section
[Useful for]{.pg-label tag="span"}

[GIS officers and analysts combining layers.]{.pg-text tag="p"}
:::

::: pg-section
[Draws on]{.pg-label tag="span"}

[[KC1 Foundations](cluster-1-foundations.html){.pg-cluster .c1} [KC3 Data Quality](cluster-3-data-quality.html){.pg-cluster .c3}]{.pg-meta tag="div"}
:::

::: pg-section
[Status]{.pg-label tag="span"}

[[In development]{.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::

::::: {#fs-gebco .pg-card}
::: pg-head
[Reading the GEBCO grid]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Covers]{.pg-label tag="span"}

[What the 15 arc-second grid shows, how to use the Type Identifier grid, and how to tell measured depths from predicted ones.]{.pg-text tag="p"}
:::

::: pg-section
[Useful for]{.pg-label tag="span"}

[Planners and analysts using global bathymetry.]{.pg-text tag="p"}
:::

::: pg-section
[Draws on]{.pg-label tag="span"}

[[KC2 Seabed](cluster-2-seabed.html){.pg-cluster .c2} [KC3 Data Quality](cluster-3-data-quality.html){.pg-cluster .c3}]{.pg-meta tag="div"}
:::

::: pg-section
[Status]{.pg-label tag="span"}

[[In development]{.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::

::::: {#fs-s44 .pg-card}
::: pg-head
[IHO S-44 survey orders]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Covers]{.pg-label tag="span"}

[The five survey orders (Exclusive, Special, 1a, 1b and 2), how total vertical uncertainty is calculated, and what each order is suitable for.]{.pg-text tag="p"}
:::

::: pg-section
[Useful for]{.pg-label tag="span"}

[Surveyors and those commissioning or approving surveys.]{.pg-text tag="p"}
:::

::: pg-section
[Draws on]{.pg-label tag="span"}

[[KC2 Seabed](cluster-2-seabed.html){.pg-cluster .c2}]{.pg-meta tag="div"}
:::

::: pg-section
[Status]{.pg-label tag="span"}

[[In development]{.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::

::::: {#fs-fitness .pg-card}
::: pg-head
[Fitness for purpose]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Covers]{.pg-label tag="span"}

[Resolution, accuracy, coverage and currency; a short set of questions to decide whether a dataset can support a given use.]{.pg-text tag="p"}
:::

::: pg-section
[Useful for]{.pg-label tag="span"}

[Anyone choosing data for a report or decision.]{.pg-text tag="p"}
:::

::: pg-section
[Draws on]{.pg-label tag="span"}

[[KC3 Data Quality](cluster-3-data-quality.html){.pg-cluster .c3} [PC Decisions](cluster-5-decisions.html){.pg-cluster .c5}]{.pg-meta tag="div"}
:::

::: pg-section
[Status]{.pg-label tag="span"}

[[In development]{.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::

::::: {#fs-metadata .pg-card}
::: pg-head
[Metadata and licences]{.pg-title tag="div"}
:::

:::: pg-body
::: pg-section
[Covers]{.pg-label tag="span"}

[The minimum information a dataset record needs, common open licences, and what to check before sharing or combining data.]{.pg-text tag="p"}
:::

::: pg-section
[Useful for]{.pg-label tag="span"}

[Data managers, GIS officers and project leads.]{.pg-text tag="p"}
:::

::: pg-section
[Draws on]{.pg-label tag="span"}

[[KC4 MSDI](cluster-4-msdi.html){.pg-cluster .c4}]{.pg-meta tag="div"}
:::

::: pg-section
[Status]{.pg-label tag="span"}

[[In development]{.pg-ex}]{.pg-tags tag="div"}
:::
::::
:::::
::::::
:::::::
