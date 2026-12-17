# Page templates

One fill-in template for each type of page on the Hydrospatial Literacy Platform. Partners can use them to draft new content or updates. A filled-in template is a page source file in the same format as `docs/pages` (see `docs/README.md`), so it can go straight into the site.

## Which template to use

| Template | Use it for | Becomes |
|---|---|---|
| `knowledge-cluster.md` | A Knowledge Cluster main page (KC1-KC4) | `docs/pages/clusters/cluster-N-name.md` |
| `practical-cluster.md` | The Practical Cluster main page (PC) | `docs/pages/clusters/cluster-5-decisions.md` |
| `practitioner-details.md` | The practitioner details page of any cluster | `docs/pages/clusters/cluster-N-name-practitioner.md` |
| `article.md` | A new article | `docs/pages/articles/article-name.md` |
| `brief.md` | A new policy or technical brief | `docs/pages/briefs/brief-name.md` |
| `info-page.md` | A simple information page (like About, Contact, Privacy) | `docs/pages/home/name.md` |
| `hub-page.md` | A page of link cards (like Resources, Workbooks and Guides) | `docs/pages/home/name.md` |
| `list-cards.md` | A new card on the Articles, Briefs, Factsheets or Practitioner Guides list | pasted into that list page |
| `glossary-term.md` | A new glossary term | pasted into `docs/pages/reference/glossary.md` |
| `dataset-entry.md` | A new data directory entry | pasted into `docs/pages/reference/data-directory.md` |

The home page, card deck page and workbook exercises page are one of a kind and have no template. Edit their files in `docs/pages` directly.

## How to fill one in

Each template opens with the same short instructions:

1. Replace every `[ADD: ...]` with your text, removing the brackets and `ADD:` too. Replace every `ADD-ADDRESS` with a page name or a full web address.
2. Leave everything else as it is. Lines starting with `:::`, text in `{curly brackets}` and fixed labels such as `[Common mistakes]` draw the boxes and layout.
3. Copy a block to add another item (a list line, a question, a reference).
4. Delete the `HOW TO` and `GUIDE` notes before sending the file back.

The `GUIDE` notes carry the word limits and rules from `docs/content-style.md`, so a filled-in page already follows the house style.

## From filled template to live page

1. The partner sends the filled `.md` file back to the platform team.
2. The platform team checks it against `docs/content-style.md` and saves it in `docs/pages`, in the folder shown above.
3. The matching `.html` page is updated from it. Until a build script exists, that step is done by hand.

Every template was tested on 17/12/2026: filled with sample text, built in the site's layout, and compared with an existing page of the same type. Each one produces the same elements and uses only styles that already exist on the site.

## Older templates

`cluster-template.html` and `practitioner-detail-template.html` are the earlier HTML versions from the KC/PC restructure plan. They are kept for reference. Use the `.md` templates for new content.
