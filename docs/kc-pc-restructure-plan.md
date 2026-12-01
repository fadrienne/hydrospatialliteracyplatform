# Cluster Restructure Plan: 4 Knowledge Clusters (KC) + 1 Practical Cluster (PC)

Status: draft for implementation (not started; wait for go-ahead)
Drafted: 1 December 2026
Scope: content, page flow and the practitioner journey only. **No change to look and feel.**

---

## 1. Decisions already made

| # | Decision |
|---|----------|
| D1 | Every cluster page follows one **shared page template** (section 4). |
| D2 | Every cluster has **exactly one diagram** (section 5). |
| D3 | Every cluster page opens with a **plain-English summary** of what the cluster is. |
| D4 | Every cluster ends with a **Practitioner details** link that opens a **separate page**. |
| D5 | Practitioner detail pages are built **only after** that cluster's main page and all its components are complete (section 7, gate G3). |
| D6 | Naming from now on: **KC1-KC4** = Knowledge Clusters, **PC** = Practical Cluster (From Data to Decisions). |
| D7 | Look and feel stays as it is (section 2). |
| D8 | All file names stay as they are (for example `cluster-5-decisions.html`). Only content and visible labels change. |
| D9 | The workbook keeps its 8 exercises. The text changes from "Ten exercises" to "Eight exercises". |

## 2. Look-and-feel guardrails (apply to every step)

Allowed:
- Changing text, headings, the order of sections, links and labels.
- Reusing existing classes: `.hero`, `.cluster-tag`, `.hero-summary`, `.meta`, `.content h2`, `.content p`, `.content ol`, `.practice`, `.practice-label`, `.references`, `.footer`.
- Inline SVG diagrams that use **only** the existing colour tokens (`--deep`, `--navy`, `--ocean`, `--sky`, `--amber`, `--c1`...`--c5`, `--text`, `--muted`, `--rule`) and the existing fonts (Syne, DM Sans).
- Native `<details>`/`<summary>` for self-check answers, styled only with existing tokens and spacing that matches `.practice`.

Not allowed:
- New colours, fonts, font sizes, widths, shadows, animations or layout patterns.
- Changes to the nav bar, hero, footer, homepage tile grid or tile colours (the approved Practical cluster split on the homepage is the one exception and is already in place).
- New CSS frameworks or external scripts.

Rule of thumb: every new component is either an `h2` section, an `ol`/`p` block, or a `.practice`-style box with a different label. If a component needs CSS, copy an existing rule and change only the selector. Because each page carries its own inline `<style>`, add any such rule **identically** to all cluster pages and the detail pages.

Check: before merging each cluster, diff the `<style>` block against `main`. The only allowed differences are the agreed component rules from this section.

## 3. Practitioner journey (the flow the pages must follow)

The five clusters become one journey, read in order but usable on its own at each stop:

| Stop | Cluster | Journey question |
|------|---------|------------------|
| 1 | **KC1** Hydrospatial Foundations | *What exactly am I asking, and where is "here"?* |
| 2 | **KC2** Seabed and Water Column | *What was actually measured, and how?* |
| 3 | **KC3** Data Types and Quality | *Is it good enough for this purpose?* |
| 4 | **KC4** Marine Spatial Data Infrastructure | *Who holds it, can I use it, and who keeps it current?* |
| 5 | **PC** From Data to Decisions | *What do I recommend, to whom, and how will we know it worked?* |

How the flow shows up on every page:
- The journey question for the stop, in italics, near the top.
- Previous / Next links at the bottom (KC1 has no previous; PC links back to the KC checklist).
- The practitioner guides (6 roles) say **which stop each role should start at**, then follow the same order.

## 4. Shared page template

### 4a. KC page (KC1-KC4), in this order

| # | Block | Built with | Content rules |
|---|-------|-----------|---------------|
| 1 | **Hero** | existing `.hero` | Tag: `Knowledge Cluster 1`. Title unchanged. `hero-summary` = one sentence. "Last reviewed" date. |
| 2 | **Summary** | `.practice` box, no label | 100-150 words. What this cluster is about and why it matters in Seychelles. No acronyms without explanation, no "do not" rules. Written for a minister, a fisher, a planner. |
| 3 | **Journey question** | one `p` with `<em>` | Only the journey question for this stop (section 3), for example *What exactly am I asking, and where is "here"?* |
| 4 | **What you will be able to do** | `h2` + `ol` | 3-4 outcomes, each starting with a verb. |
| 5 | **Core concepts** | 3-4 `h2` sections | Plain-language explanations of the key ideas, with Seychelles examples. Technical rules move to the detail page. Glossary links kept. |
| 6 | **Diagram** | inline SVG in `<figure>` + `<figcaption>` | See section 5. |
| 7 | **Common mistakes** | `.practice` box, label "Common mistakes" | 3-5 short items. Most current "Do not..." sentences go here. |
| 8 | **Check your understanding** | `h2` + 3-5 `<details>` | Question in `<summary>`, answer inside. |
| 9 | **Practice** | existing `.practice` box | Links to the matching workbook exercise (section 6). |
| 10 | **Related datasets** | `.references`-style list | 3-6 links to data-directory entries. |
| 11 | **Key terms** | `.references`-style list | Glossary terms used on the page. |
| 12 | **Practitioner details** | `.practice` box, label "Practitioner details" | 1-2 sentences on what is on the detail page + link. Added only once gate G3 is passed. |
| 13 | **References** | existing `.references` | At least 4 authoritative sources. |
| 14 | **Previous / Next** | `p` with two links | Journey navigation. |

### 4b. PC page (differences from the KC template)

- Hero tag: `Practical Cluster`.
- Block 3 becomes **"Before you start"**: a 4-line checklist linking back to KC1-KC4 ("Have you fixed your references? (KC1)", etc.).
- Add a **worked example** of the five-field decision brief (action, authority, evidence, uncertainty, review date), filled in for a hypothetical Seychelles decision.
  - The example sits in a `.practice` box whose label reads **"Hypothetical example"**, so it is never mistaken for a real decision.
  - The first line of the box repeats it in plain words: "This is a made-up decision used for teaching. It is not a real proposal."
- Previous link goes to KC4; there is no Next. Instead, add "Back to your practitioner guide".

### 4c. Practitioner detail page (one per cluster, built last)

- File name: `cluster-N-<slug>-practitioner.html` (for example `cluster-1-foundations-practitioner.html`).
- Same `<head>`, nav, hero, footer and inline CSS as its cluster page (copied, not changed).
- Hero tag: `KC1 · Practitioner details`.
- Content: the current technical text (rules, workflows, specifications), expanded with standards, parameters, worked numbers and checklists. This is where "do / do not" language belongs.
- Ends with a link back to the cluster page and to the workbook exercise.

## 5. One diagram per cluster

| Cluster | Diagram | Shows |
|---------|---------|-------|
| KC1 | Reference-surface stack | Ellipsoid, geoid, mean sea level, chart datum and seabed, with arrows for ellipsoidal height, orthometric height and charted depth |
| KC2 | Acoustic measurement chain | Position + motion + sound speed + tide + offsets → reduced depth; inset: single-beam vs multibeam footprint |
| KC3 | Resolution is not accuracy | One reef feature shown as a coarse grid, a resampled fine grid (same information) and a true outline |
| KC4 | MSDI as an institution | Governance, standards, people, data and services, with custodian / approver / maintainer roles |
| PC | Evidence chain | Question → layer → method → uncertainty → accountable decision-maker → indicator → review |

Rules for every diagram:
- Inline SVG, existing colour tokens and fonts only, max width that of `.content` (720px).
- Readable at 360px phone width (test it).
- `role="img"`, `aria-label` and a `<figcaption>` explaining it in one sentence.
- Labels in plain English; technical terms link to the glossary in the caption.

## 6. Content map per cluster

Keep all existing accurate text. It moves either into plain-language "core concepts" (main page) or into the detail page.

### KC1 Hydrospatial Foundations
- **Add:** what "hydrospatial" means and how it grew from hydrography; why it matters for a SIDS (EEZ about 1.3 million km² vs about 455 km² of land); the CRSs and datums practitioners meet locally (for example WGS 84 / UTM zone 40S, the legacy Mahé 1971 datum); local tide references (for example the Pointe La Rue tide gauge).
- **Main page:** defining the spatial question; position vs height; depth references, explained plainly.
- **Detail page:** the 6-step reproducible workflow, transformation documentation, geoid and vertical transformation rules.
- **Workbook link:** Exercise 03 Coordinate and datum worksheet (also 01 Decision brief for framing).

### KC2 Seabed and Water Column
- **Add:** seabed habitat mapping (backscatter, substrate classes, ground-truthing); Seychelles seascapes (Seychelles Bank, Amirantes, Saya de Malha); Seabed 2030 and outer-island coverage gaps; crowdsourced bathymetry from fishers and yachts; monsoon seasonality and sampling; the 1998 and 2016 bleaching events; IHO S-44 survey orders in plain words.
- **Main page:** observations vs surfaces; survey methods; what water-column data can and cannot tell you.
- **Detail page:** measurement-chain corrections, offsets, sound-speed practice, CTD processing, uncertainty propagation, survey specification.
- **Workbook link:** Exercise 08 Seychelles Bank exercise.

### KC3 Data Types and Quality
- **Add:** raster vs vector ("one reef shown four ways"); VMS vs AIS; local and traditional knowledge as data, with how to document and credit it; climatology vs event; showing uncertainty on maps.
- **Main page:** what a sensor really observes; resolution vs accuracy; reading vessel data with care.
- **Detail page:** quality flags, provenance records, minimum quality note, SDB validation, AIS aggregation and confidentiality.
- **Workbook link:** Exercise 04 Quality and coverage worksheet and 05 Fitness-for-purpose rubric.

### KC4 Marine Spatial Data Infrastructure
- **Add:** a "who holds what" overview of Seychelles marine data holders (drawn from the data directory); FAIR and CARE principles; the S-100 framework; regional links (OBIS / AfrOBIS, IOC ODIS, Nairobi Convention clearing house); a simple MSDI maturity self-check (based on IHO C-17); working in low-bandwidth conditions.
- **Main page:** MSDI as an institution; data sovereignty in plain terms; why metadata matters.
- **Detail page:** minimum metadata fields, interoperability rules, WMS/WFS, stewardship agreement contents, access classes.
- **Workbook link:** Exercise 02 Source and rights register and 06 National stewardship agreement.

### PC From Data to Decisions
- **Add:** maritime zones and the EEZ, including the Seychelles-Mauritius Joint Management Area; how MSP zones relate to the 30% protection target; case studies (2018 debt-for-nature swap and SeyCCAT, the blue bond, a coastal adaptation or port decision); communicating uncertainty to ministers and tribunals; the worked decision brief.
- **Main page:** start from the decision and the authority; evidence chains; indicators; trade-offs, all in plain language.
- **Detail page:** indicator specification (baseline, numerator, denominator...), boundary verification, consultation records, legal-source checking.
- **Workbook link:** Exercise 01 Decision brief and 07 MSP and MPA evidence chain.

All new facts are added to the cluster's References with their source.

## 7. Implementation phases

Work on a branch (for example `content/kc-pc-restructure`). One pull request per phase, or per cluster in phases 2-4.

### Phase 0: Preparation (no page changes)
1. Write a one-page content style guide `docs/content-style.md`: plain-English rules, word limits per block, KC/PC naming, glossary linking.
2. Build a template skeleton `docs/templates/cluster-template.html` by copying `cluster-1-foundations.html` and replacing content with the 14 blocks from section 4a as placeholders. Do the same for the detail page (section 4c).
3. Fix existing inconsistencies found during the review (D9):
   - `exercises.html`: change "Ten exercises" to "Eight exercises".
   - `practitioner-guides.html`: recommendations that point to "09 Field and low-bandwidth checklist" (which does not exist) are replaced with one of the existing exercises 01-08.
4. File names stay as they are (D8); only visible labels and content change.

### Phase 1: KC / PC naming and flow across the site (labels only)
Status: done (1 December 2026), except the homepage tile descriptions, which stay until the cluster content is rewritten (they describe content the new pages will add). Data-directory and glossary filters now read KC1-KC4 and PC; their internal `data-cluster` values are unchanged.

Files that mention clusters: `index.html`, `about.html`, `card-deck.html`, `glossary.html`, `data-directory.html`, `practitioner-guides.html`, and the five cluster pages.
1. Cluster heroes: `Cluster 1` → `Knowledge Cluster 1` ... `Cluster 5` → `Practical Cluster`.
2. Homepage: already done (1 December 2026). The intro reads "Four knowledge clusters and one practical cluster."; PC sits under its own "Practical cluster" label with a sky-blue tile. Still to do: rewrite tile descriptions so they match the page content (KC1 currently promises "what hydrospatial science is", which the page does not yet cover).
3. Practitioner guides: chips `C1 Foundations` → `KC1 Foundations` ... `C5 Decisions` → `PC Decisions`. Add one line per role: "Start at: KCx".
4. Card deck, about page, glossary and data directory: update any "Cluster N" / "CN" wording.
5. Search the whole repo for `Cluster [0-9]` and `C[1-5]` to make sure nothing is missed.
6. Optional, needs your call: the large "05" watermark in the PC hero is set in CSS (`content:'05'`). Changing it to "PC" changes text, not style. Leave it if in doubt.

### Phase 2: Pilot KC1 (main page)
Status: done. Gate G1 passed (KC1 approved, 1 December 2026). Template unchanged.

1. Build KC1 with all blocks 1-11, 13, 14 from the template (block 12 comes later).
2. Draw the KC1 diagram.
3. Review against the **cluster checklist** (section 8).
4. **Gate G1:** you review the pilot. Adjust the template if needed **before** starting the other clusters.

### Phase 3: KC2, KC3, KC4 (main pages)
Status: done. Gate G2 passed (KC2-KC4 approved, 1 December 2026). Original technical text saved in docs/practitioner-drafts/.

Repeat the phase 2 steps for each, using the adjusted template. They can be written in parallel because they touch different files; the style guide keeps them consistent.
- **Gate G2:** each cluster passes the checklist.

### Phase 4: PC (main page)
Status: done. PC approved (1 December 2026). Journey question kept above the "Before you start" box. Original technical text saved in docs/practitioner-drafts/pc-decisions.md.

Build from template 4b. Write it last, because it links back to KC1-KC4.

### Phase 5: Practitioner detail pages
Status: done. Approved (1 December 2026). Gate G3 passed. Five pages: cluster-N-<slug>-practitioner.html, linked from block 12 of each cluster page. PC main page also broadened beyond marine spatial planning (navigation, coastal protection, fisheries, infrastructure, emergencies, blue carbon).

For each cluster, **only when its main page has passed the checklist (gate G3):**
1. Create the detail page from template 4c.
2. Move and expand the technical content.
3. Add block 12 (Practitioner details link) to the cluster page.
4. Link the detail page from the workbook exercise and practitioner guide where useful.

### Phase 6: Cross-linking the journey
Status: done. Approved (1 December 2026). Workbook exercises, practitioner guides, data directory (24 datasets), glossary (60 terms) and card deck now link to the clusters and detail pages.

1. Workbook: each exercise links back to its cluster (and detail page).
2. Practitioner guides: each role links to its starting cluster and the relevant detail pages.
3. Data directory: each dataset lists the clusters that use it.
4. Glossary: optional "Used in: KC1, KC3" line per term.
5. Card deck page: update planned sets to KC1-KC4 + PC.

### Phase 7: Final QA
Status: done (1 December 2026). No broken internal links; two broken external links fixed (CARE principles, IHO DCDB); styles differ from main only by the approved component rules and the homepage Practical cluster tile; all 19 pages fit a 375 px phone screen; headings, diagram labels, captions and self-check questions pass; review dates set to December 2026. Optional stakeholder read-through not done.

1. Link check across all pages (no broken internal or external links).
2. `<style>` diff against `main` shows only the agreed component rules.
3. Phone width (360px) and desktop check of every page and diagram.
4. Accessibility: heading order, diagram alt text, `<details>` keyboard use, link text.
5. Update "Last reviewed" dates.
6. Optional: stakeholder read-through with one person per practitioner role.

## 8. Cluster checklist (definition of done)

A cluster main page is done when:
- [ ] Hero uses the KC/PC label; one-sentence summary; review date.
- [ ] Plain-English summary box (no label), 100-150 words, no unexplained jargon.
- [ ] Journey question shown on its own, in italics.
- [ ] 3-4 learning outcomes.
- [ ] 3-4 core-concept sections in plain language, glossary links in place.
- [ ] One diagram with caption and alt text, readable on a phone.
- [ ] Common mistakes box (3-5 items).
- [ ] 3-5 self-check questions with answers.
- [ ] Practice box linked to the right workbook exercise.
- [ ] 3-6 related datasets linked to the data directory.
- [ ] Key terms list.
- [ ] At least 4 references; all new facts sourced.
- [ ] Previous / Next links work.
- [ ] No look-and-feel changes beyond section 2.
- [ ] PC only: worked decision brief is labelled "Hypothetical example".

Then, after gate G3:
- [ ] Practitioner detail page built and linked from block 12.

## 9. Suggested order of work at a glance

```
Phase 0  Prep: style guide, template, "Eight exercises" text fix
Phase 1  Rename to KC1-KC4 + PC everywhere (labels only)
Phase 2  KC1 pilot  -> Gate G1 (your review, adjust template)
Phase 3  KC2, KC3, KC4  -> Gate G2
Phase 4  PC
Phase 5  Practitioner detail pages, one per cluster after Gate G3
Phase 6  Cross-link workbook, guides, directory, glossary, card deck
Phase 7  QA and launch
```
