# docs

This folder holds the working files behind the Hydrospatial Literacy Platform. Nothing in it is part of the live site (see "Not served by Vercel" below).

| Folder or file | What it is |
|---|---|
| `pages/` | **The Markdown source of every page on the site.** One `.md` file per `.html` page, plus the shared pieces needed to rebuild them. Edit content here first. |
| `page-types.md` | The page types on the site and what a template for each would hold. |
| `content-style.md` | Writing rules for cluster and practitioner pages. |
| `kc-pc-restructure-plan.md` | The KC1-KC4 + PC restructure plan. |
| `practitioner-drafts/` | Earlier drafts of the practitioner detail pages. The current text is in `pages/clusters/*-practitioner.md`. |
| `templates/` | Fill-in templates for each page type, for partners and new content (see `templates/README.md`). |
| `supabase/registrations.sql` | Table used by the Register form. |
| `supabase/feedback.sql` | Table used by the beta Feedback form (`hlp_feedback`), with queries for quotable answers. |

## pages/: one Markdown file per page

```
pages/
  home/        index, about, contact, privacy, register, feedback, resources
  clusters/    KC1-KC4 and PC main pages, each with its practitioner details page
  articles/    articles list and the three articles
  briefs/      briefs list and the two full briefs
  workbooks/   workbook hub, exercises, factsheets, practitioner guides, card deck
  reference/   glossary (80 terms) and data directory (dataset cards)
  _partials/   shared HTML: <head>, SeyCCAT_ETF funder strip, top nav, footers, glossary term and dataset card templates
  _styles/     the inline <style> block of each page, one file per distinct block
  _scripts/    page scripts that sit after the footer (glossary, data directory, register, feedback)
```

Each `.md` keeps the name of the page it produces (`clusters/cluster-2-seabed.md` becomes `cluster-2-seabed.html` at the repo root). The `output:` line in each file says which page it is. File names follow the rule in `content-style.md`: they never change.

These files were converted from the live HTML at commit `9b51461` (17/12/2026). A test rebuild of all 30 pages from these files matched the live pages element for element, text for text and attribute for attribute. Until a build script exists, the HTML pages are still what the site serves, so **any edit made here also has to reach the matching `.html` file** (by hand, or by a build step).

## The top of each file (front matter)

Everything that sits outside the page body lives between the two `---` lines:

```yaml
output: cluster-2-seabed.html        # page this file produces
section: clusters                    # folder group, for your own sorting
title: "Seabed and Water Column"     # the <title> shown in the browser tab
lang: en                             # <html lang="...">
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?..."   # Google Fonts stylesheet
  scroll_reset: always               # always | unless-hash (list pages keep #anchor jumps)
  analytics: vercel                  # adds /_vercel/insights/script.js
  description: ""                    # empty today; fill to add meta description + og tags
  og_image: ""                       # empty today; full https address of a share image
styles: _styles/cluster-2.css        # inline <style> block for this page
nav:                                 # top bar from _partials/nav.html
  title: "Hydrospatial Literacy Platform"
  parent: {label: Articles, href: articles.html}   # optional breadcrumb
footer: standard                     # standard | home (_partials/footer*.html)
script: _scripts/glossary.js         # only on pages with a script after the footer
records: ...                         # only on glossary and data directory (see below)
```

`nav: none` means the page draws its own header in the body (only the home page does this).

`description` and `og_image` are not on any live page yet. `_partials/head.html` already shows where those tags go once they are filled in.

## The page body

The body is ordinary Markdown (headings, paragraphs, lists, links, `*italic*`, `**bold**`) with four extra conventions so that nothing in the HTML is lost. They use Pandoc's Markdown syntax, so the files stay valid Markdown that Pandoc can read.

**1. Boxes and containers: fenced blocks.** A block between colon fences becomes a `<div>` with that class:

```
::: practice
[Common mistakes]{.practice-label tag="div"}

- Treating a global depth grid as a recent survey.
:::
```

Attributes go in braces: `::: {#directory .directory}` gives `id` and `class`. Outer blocks use more colons than inner ones (`::::` around `:::`) so you can see the nesting. A `tag` attribute changes the element: `:::: {.content tag="main"}` is `<main class="content">`, and the same works for `nav`, `section`, `figure`, `details` and `a` (a whole card that is a link, with `href="..."`).

**2. One-line elements: a bracketed span with `tag`.** When a box holds only a line of text, it is written on one line:

```
[Knowledge Cluster 2]{.cluster-tag tag="div"}          ->  <div class="cluster-tag">Knowledge Cluster 2</div>
[Last reviewed December 2026]{.meta tag="p"}            ->  <p class="meta">...</p>
[A question?]{tag="summary"}                            ->  <summary>A question?</summary>
[]{.divider tag="hr"}                                   ->  <hr class="divider">
```

Rules for the build: an element with `tag` that stands alone in a paragraph is not wrapped in `<p>`. A span without `tag` is an ordinary `<span>` (`[80 terms]{.res-count}`). `tag="none"` means "no element": its contents go straight into the parent box (used where the HTML mixes loose text and boxes, mostly on the home page tiles). A fenced block with `tag="ul"`, `tag="ol"` or `tag="dl"` around a single list puts its class on that list (for example `{.plain tag="ul"}`).

**3. Links.** `[text](page.html)`. Extra attributes follow in braces: `[GEBCO data products](https://www.gebco.net/){target="_blank" rel="noopener"}` (external links always carry these two, as `content-style.md` asks). Glossary links stay `glossary.html#term-<slug>`.

**4. Raw HTML: only where Markdown cannot say it.** Diagrams (inline SVG), the Register form, icons, the search box and filter buttons are kept exactly as HTML, marked so nobody mistakes them for text:

````
```{=html}
<svg viewBox="0 0 480 360" role="img" aria-label="...">...</svg>
```
````

or inline as `` `<svg ...>...</svg>`{=html} ``. Edit these as HTML. HTML comments (`<!-- CLUSTERS -->`) on the home page are kept as they are.

## Glossary and data directory: one entry per heading

Inside the `::: {.records ...}` block, every `###` heading is one entry, filled into `_partials/record-term.html` or `_partials/record-dataset.html`.

Glossary term:

```
### Acoustic backscatter {#term-acoustic-backscatter}

- Cluster: 2
- Definition: Sound reflected from the seabed or water column, influenced by material and measurement geometry.
- Use or Purpose: Use calibrated backscatter to investigate seabed variation near the Seychelles Bank.
```

Cluster is a number: 1-4 for KC1-KC4, 5 for PC. The coloured dot comes from `cluster_colours` in the front matter. The `{#term-...}` anchor is what cluster pages link to, so do not change an existing one.

Dataset card:

```
### GEBCO_2026 global bathymetric grid {#ds-gebco-2026}

- Cluster: 2
- Provider: GEBCO / IHO / IOC-UNESCO / Seabed 2030
- Use: Global 15-arc-second coverage includes Seychelles. ...
- Access (free): Free use, attribution
- Format: NetCDF / GeoTIFF
- Link: [gebco.net](https://www.gebco.net/data-products-gridded-bathymetry-data/gebco2026-grid)
```

The cluster badge (KC2) is added from the Cluster number. `Access (free|login|restricted)` and `Format` lines become badges in the order written. The `{#ds-...}` anchor is optional (14 of the 40 cards have none). The link opens in a new tab and gets the ↗ arrow automatically.

## Updating the site from these files

1. Edit the `.md` file (and `_styles`, `_partials` or `_scripts` only if layout or behaviour changes).
2. Rebuild the matching `.html` page: head from `_partials/head.html`, the funder strip from `_partials/funders.html` straight after `<body>` (every page, required by the SeyCCAT_ETF branding guidelines), nav and footer partials, the body converted from Markdown with the rules above, the page script last.
3. Open the page locally and compare with the live one before merging.

There is no build script in the repo yet. Rebuilding by hand works for small text edits. For regular updates, a small script is the reliable route: Pandoc (with `auto_identifiers` and `smart` turned off) plus a post-processing step that applies the `tag` rules and the record templates. Pandoc turns a `<div class="section">`, and some divs that start with a heading, into `<section>`; the script has to turn those back into `<div>`.

## Not served by Vercel

The site is deployed from the repo root with no build step, so Vercel publishes every file in the repo, including this folder (for example `/docs/content-style.md` is public today). `.vercelignore` at the repo root now lists `docs`, so from the next deployment these working files stay in GitHub but are not published on the site. Nothing on the site links to `docs/`.
