# Page types and what each template needs

Written 17/12/2026 from the Markdown sources in `docs/pages` (commit 3d33570). This is the plan for templates. The fill-in templates for each type are in `docs/templates`; the build script that would join them to a shared layout does not exist yet.

## The idea

Today each page carries its full layout: head, nav, footer, about 40-60 lines of CSS, and the markup for every box. A template takes the layout out of the page. The `.md` file then holds only what changes from page to page (the text and a few settings), and the template says how to lay it out.

Templates only save work once a build script joins the two (see the last section). Until then they are reference files.

Everything below is shared by all pages and belongs in one **base layout**, not in each template:

- `<head>`: charset, viewport, title, fonts, scroll reset, Vercel Analytics (today `_partials/head.html`)
- top nav with optional breadcrumb (`_partials/nav.html`)
- footer (`_partials/footer.html`)
- the CSS every page repeats: colour tokens (`--deep`, `--navy`, `--ocean`, `--c1` to `--c5`, `--text`, `--muted`, `--rule`), reset, body, links, `.nav`, `.footer`

## Summary

| # | Type | Pages | Style today | Template effort |
|---|------|-------|-------------|-----------------|
| 1 | Knowledge cluster page | KC1-KC4 main pages (4) | `cluster-1.css` to `cluster-4.css`, identical except colour and number | Low |
| 2 | Practical cluster page | PC main page (1) | `cluster-5.css`: light hero and boxes instead of dark | Low (a light variant of type 1) |
| 3 | Practitioner details | 5 | shares its cluster's CSS | Low |
| 4 | Article | 3 | `article-and-brief.css` (+1 rule on one article) | Low |
| 5 | Brief | 2 | `article-and-brief.css` | Low |
| 6 | Card list | articles, briefs, factsheets, practitioner guides (4) | `listing.css` family, identical except the hero symbol | Medium |
| 7 | Info page | about, contact, privacy, register, feedback (5) | `about.css` family, small additions | Low |
| 8 | Hub page | resources, workbook (2) | similar, different hero symbol and badge | Low |
| 9 | Search list | glossary, data directory (2) | own CSS and script each | Done in effect (records) |
| - | One-offs | home, card deck, exercises | own CSS | Keep as single pages |

## 1. Knowledge cluster page (KC1-KC4)

The CSS of the four pages is identical apart from two values, so one template covers all four.

Settings (front matter):
- `cluster`: 1-4. Sets the colour (`#0a2a52`, `#1a3a6e`, `#1a5a90`, `#1e6aaa`) and the hero watermark number (`01`-`04`)
- `tag`: "Knowledge Cluster 2"
- `title`, `summary` (hero sentence), `last_reviewed` ("December 2026")
- `previous` and `next` (label and page) for the journey links at the bottom

Content blocks, in the fixed order set by `content-style.md`:
1. Summary box (no label), 100-150 words
2. Journey question, in italics
3. What you will be able to do: 3-4 outcomes
4. Core concepts: 3-4 `##` sections
5. Diagram: inline SVG and a one-line caption
6. Common mistakes: 3-5 items
7. Check your understanding: 3-5 question and answer pairs (shown as open/close boxes)
8. Practice: 2-4 sentences and the workbook exercise link
9. Practitioner details: teaser sentence and link
10. Factsheets and briefs: list of links
11. References: list of external links (open in a new tab)

In the `.md`, blocks 4 and 5 stay as free Markdown. The others can become named sections or simple lists, so the template draws the boxes.

## 2. Practical cluster page (PC)

Same blocks as type 1, plus two extra boxes: "Before you start" (after the hero) and "Hypothetical example" (after the diagram).

Its CSS differs from KC1-KC4 in one deliberate way: the hero and the boxes are light blue (`#daeef8`) with dark text, where the KC pages have a dark hero and grey-blue boxes. The rest is the same. So PC fits as a light variant of template 1, switched on with one setting (for example `style: light`), rather than a template of its own.

## 3. Practitioner details (5 pages)

Uses its cluster's colour and number, so it takes the same `cluster` setting as types 1 and 2.

Settings: `cluster`, `tag` ("KC2 · Practitioner details"), `title`, `summary`, `last_reviewed`, `previous`/`next`.

Content blocks:
1. Who this page is for (box)
2. Technical `##` sections (4-6)
3. Worked example (box)
4. Checklist (box)
5. Apply it (box, with workbook links)
6. Standards and references (links)
7. Journey links

## 4. Article (3 pages)

Settings: `tag`, `title`, `summary`, `meta` (author and source line, for example "By Francesca Adrienne · Blog article"), breadcrumb back to Articles, `previous`/`next`.

Content: free Markdown body with `##` sections. Optional `source_note` box (only the hydrospatial domain article has one today; adding its one CSS rule to the template makes all three articles share one style). Optional references list.

## 5. Brief (2 pages)

Same layout and CSS as articles, with fixed boxes.

Settings: as for articles, breadcrumb back to Briefs.

Content blocks:
1. Key messages (box, list)
2. `##` sections: The situation, Why it matters or Why access is unequal, The challenge or What fair access means, What could help
3. Use this brief (box)
4. References

## 6. Card list (4 pages)

The CSS of all four is identical except the hero watermark symbol (¶, ❏, ◎). Each page is a hero, a short intro and a list of cards.

Settings: `title`, `summary`, `watermark` symbol, breadcrumb parent.

Cards, written as one `###` entry each (the same way as the glossary):

| Page | Cards | Fields per card |
|------|-------|-----------------|
| Articles | 3 | Published, Covers, Related clusters (links) |
| Briefs | 8 | Covers, Useful for, Draws on, Status, cluster links, anchor (`br-...`) |
| Factsheets | 6 | Covers, Useful for, Draws on, Status, cluster links, anchor (`fs-...`) |
| Practitioner guides | 12 | Role context, Core hydrospatial questions, Start at, Priority clusters, Practitioner details |

One template with a list of labelled fields per card covers all four. The anchors matter: cluster pages link to `factsheets.html#fs-gebco` and `briefs.html#br-navigation`.

## 7. Info page (about, contact, privacy, register, feedback)

Hero, then a column of sections, each with a small label, a `##` heading and text, separated by dividers.

Settings: `title`, `summary`.

Content: `##` sections, each with a `label`. Optional extras, each with a small CSS addition: info grid (about), cluster list (about), call to action strip (about), notice box (contact, privacy, register), the Register form (register) and the Feedback form (feedback), each kept as HTML with its script.

## 8. Hub page (resources, workbook)

Hero (with an optional "Work in progress" badge), short intro, and a grid of link cards.

Settings: `title`, `summary`, `watermark`, `work_in_progress` (true/false).

Cards: title, description, badge ("Work in progress", "Phase 2"), link and button text ("Read more →", "Open →").

## 9. Search list (glossary, data directory)

Already split into entries in the Markdown (`###` per term or dataset) with record templates in `docs/pages/_partials`. What's left: generate the counts ("80 terms", "50 datasets") from the number of entries instead of typing them. Until then, update the data directory hero, its counter and the two home page mentions by hand whenever a card is added (50 cards on 31/12/2026).

## One-offs

- **Home page:** unique layout (tiles, resource strip). Keep it as one page with its own CSS. The counts it shows (80 terms, 50 datasets) should come from the glossary and directory once a build exists.
- **Card deck:** a single "coming in Phase 2" page. Could become an info page.
- **Exercises:** 6 workbook cards with field pills and a PDF download each. Could be a card list later, but it is the only page of its kind.

## Suggested order

1. Base layout plus a small build script, tried on one Knowledge cluster page, and checked against the live page before anything else.
2. The rest of types 1 and 3 (9 pages, one shared style).
3. PC (type 2) as the light variant.
4. Articles and briefs (5 pages, one style).
5. Card list (4 pages).
6. Info and hub pages.

## The build script

A short script in the repo (for example `scripts/build.py` or a Node equivalent) that, for each `.md` in `docs/pages`:

1. reads the settings at the top
2. converts the body with the rules in `docs/README.md`
3. fills the type's template and the base layout
4. writes the `.html` page at the repo root

Run it before each commit, or have Vercel run it on deploy. Running it on deploy changes how the site is published, so decide that separately. The existing `docs/templates/cluster-template.html` and `practitioner-detail-template.html` are hand-copy templates with `[placeholders]`. They are a good starting point for types 1 and 3, but they are not build templates.
