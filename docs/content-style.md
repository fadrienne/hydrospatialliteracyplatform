# Content Style Guide: Knowledge Clusters and Practical Cluster

Use this guide for every cluster page (KC1-KC4, PC) and every practitioner detail page.
It goes with `docs/kc-pc-restructure-plan.md` and the templates in `docs/templates/`.

---

## 1. Names and labels

| Use | Not |
|-----|-----|
| **KC1** Hydrospatial Foundations | C1, Cluster 1 |
| **KC2** Seabed and Water Column | The Seabed and Water Column |
| **KC3** Data Types and Quality | C3 |
| **KC4** Marine Spatial Data Infrastructure | C4 |
| **PC** From Data to Decisions | C5, Cluster 5, Practitioners Cluster |
| Knowledge Cluster (KC) | knowledge module, unit |
| Practical Cluster (PC) | practitioner cluster |

- Hero tags: `Knowledge Cluster 1 · KC1` ... `Knowledge Cluster 4 · KC4`, `Practical Cluster · PC`.
- Detail page hero tags: `KC1 · Practitioner details` ... `PC · Practitioner details`.
- In running text, write the full name the first time on a page, then the short form: "Knowledge Cluster 2 (KC2)", then "KC2".
- File names never change (for example `cluster-5-decisions.html` stays).

## 2. Two voices

| | Cluster main page | Practitioner detail page |
|---|---|---|
| Reader | Planner, policymaker, manager, new practitioner | GIS officer, surveyor, analyst |
| Purpose | Understand the idea and why it matters | Do the work correctly |
| Tone | Explains, uses examples | Instructs, uses rules and checklists |
| "Do not..." rules | Only in the Common mistakes box | Allowed throughout |
| Numbers and parameters | Only when they help understanding | Expected |

## 3. Plain-English rules (main pages)

1. **Short sentences.** Aim for 20 words or fewer; never more than 30.
2. **One idea per paragraph.** Paragraphs of 2-4 sentences.
3. **Explain every acronym** the first time: "coordinate reference system (CRS)". Exceptions: KC, PC, GIS.
4. **Everyday words first, then the technical term.** "The zero line that depths are measured from, called the chart datum."
5. **Active voice.** "The survey team records the tide", not "The tide is recorded".
6. **Address the reader as "you"** where natural.
7. **Use Seychelles examples** (Mahé, Praslin, La Digue, the Seychelles Bank, the outer islands, Aldabra) before global ones.
8. **No hedging stacks.** One qualifier is enough ("usually", not "may often typically").
9. **No dash characters for asides.** Use commas, parentheses or colons. Hyphens only in compound words and number ranges (3-5).
10. **UK spelling**, as the rest of the platform uses ("colour", "harbour", "metres").

## 4. Word limits per block (main page)

| Block | Limit |
|-------|-------|
| Hero summary | 1 sentence, max 30 words |
| Summary box (no label) | 100-150 words |
| Where this fits | 1-2 sentences |
| What you will be able to do | 3-4 outcomes, max 15 words each, each starts with a verb |
| Core concepts | 3-4 sections, each 80-160 words |
| Diagram caption | 1 sentence, max 30 words |
| Common mistakes | 3-5 items, max 25 words each |
| Check your understanding | 3-5 questions; answers max 50 words |
| Practice | 2-4 sentences + exercise link |
| Practitioner details teaser | 1-2 sentences |
| References | at least 4 |

Whole main page target: about 1,000-1,400 words of body text.

## 5. Learning outcomes

Start with a verb the reader can show they have done:
explain, identify, distinguish, compare, check, choose, record, describe, judge.

Avoid: understand, know, appreciate, be aware of.

## 6. Self-check questions

- Ask about a situation, not a definition. Good: "A colleague sends you a depth grid with no vertical datum. What do you ask first?" Weak: "What is a datum?"
- The answer explains *why*, in plain words.
- Mix: at least one "spot the mistake" and one "what would you do" question per page.

## 7. Common mistakes

- Write the mistake as something a person actually does: "Overlaying two layers because they look aligned on screen."
- Follow with the consequence in a few words: "...they may still be metres apart."

## 8. Links

- **Glossary:** link a term the first time it appears on the page, using `glossary.html#term-<slug>`. Do not link the same term twice on one page. Check the anchor exists in `glossary.html`.
- **Workbook:** `exercises.html#exercise-0N`.
- **Data directory:** link to the dataset's anchor in `data-directory.html`.
- **Other clusters:** use the cluster name as link text, not "click here".
- **External links:** `target="_blank" rel="noopener"`.
- Link text says where it goes: "GEBCO data products", not "this link".

## 9. Workbook mapping

| Cluster | Main exercise(s) |
|---------|------------------|
| KC1 | 03 Coordinate and datum worksheet (01 Decision brief for framing) |
| KC2 | 08 Seychelles Bank exercise |
| KC3 | 04 Quality and coverage worksheet, 05 Fitness-for-purpose rubric |
| KC4 | 02 Source and rights register, 06 National stewardship agreement |
| PC | 01 Decision brief, 07 MSP and MPA evidence chain |

The workbook has eight exercises (01-08).

## 10. References

- At least 4 per main page, authoritative sources first: IHO, IOC-UNESCO, EPSG, OGC, national Seychelles bodies, peer-reviewed papers.
- Every new fact added to a page has a source in its References list.
- Format: linked title only, as on the current pages.

## 11. Hypothetical examples

- Any made-up decision, place use or scenario sits in a `.practice` box labelled **"Hypothetical example"**.
- The first line of the box says: "This is a made-up decision used for teaching. It is not a real proposal."
- Never name a real person; use roles ("the planner", "the surveyor").

## 12. Look and feel (summary of plan section 2)

- Use only existing classes, colour tokens and fonts.
- New boxes reuse `.practice` with a different label.
- Diagrams are inline SVG using existing colour tokens, with `role="img"`, `aria-label` and a `<figcaption>`.
- Any added CSS rule is copied identically into every cluster and detail page.

## 13. Before you mark a page done

Run through the cluster checklist in section 8 of the plan, then:
- [ ] Every acronym explained on first use.
- [ ] No paragraph over 4 sentences on the main page.
- [ ] All glossary, workbook and data-directory links open the right place.
- [ ] Page read aloud once: anything that trips you up gets rewritten.
