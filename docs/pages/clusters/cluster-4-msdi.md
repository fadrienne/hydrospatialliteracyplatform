---
# Source for cluster-4-msdi.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-4-msdi.html
section: clusters
title: "Marine Spatial Data Infrastructure"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/cluster-4.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
converted_from: cluster-4-msdi.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 4]{.cluster-tag tag="div"}

# Marine Spatial Data Infrastructure

[How marine data is found, shared, licensed and looked after, and who is responsible for keeping it trustworthy over time.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
Good data is only useful if people can find it, are allowed to use it, and can trust that it is up to date. In Seychelles, marine data is held by many organisations: fisheries records, nautical surveys, protected-area monitoring, research projects and international databases. A marine spatial data infrastructure (MSDI) is the set of agreements, standards, people and systems that lets this data be shared safely. It is much more than a website or a map portal. This cluster explains who holds data, what a good data record should contain, how agencies can exchange data without confusion, and how to agree who looks after a dataset so it stays reliable long after a project ends.
:::

*Who holds it, can I use it, and who keeps it current?*

## What you will be able to do

1. Describe an MSDI as people, rules and systems, not only a portal.
2. Identify who holds, approves and maintains a dataset.
3. Check that a dataset has the metadata and licence needed to use it.
4. Explain what agencies must agree before sharing data.

## More than a portal

A [marine spatial data infrastructure](glossary.html#term-msdi) has five parts: governance (who decides), standards (how data is described and exchanged), people (skills and roles), data, and services (the ways people find and access it). A new map portal can make data easier to find, but on its own it does not settle who has authority over the data, who updates it, or who pays to keep it running.

This matters for [data sovereignty](glossary.html#term-data-sovereignty): a country's control over data about its own waters. Data stored on an overseas server, or collected by a foreign project, may not be under national control. Contracts, licences and exit arrangements decide that, not where the files happen to sit.

## Who holds what

Every dataset needs named people behind it. The [data custodian](glossary.html#term-data-custodian) is the organisation responsible for it. Someone approves who may access it, and someone maintains it technically. These can be different people, and all three should be written down.

In Seychelles, marine data is spread across government agencies, statutory bodies, research groups, non-governmental organisations and international programmes. Fisheries data, nautical survey data and protected-area monitoring often sit with different organisations. Global databases, such as [OBIS](data-directory.html#ds-obis) for species records and [WDPA](data-directory.html#ds-wdpa) for protected areas, hold copies of some national data. Always ask whether a global copy is the latest, authoritative version.

## Metadata: the label on the box

[Metadata](glossary.html#term-metadata) is the information that describes a dataset: what it is, who made it, when, where, how, how good it is, and what you may do with it. A dataset without metadata is like an unlabelled box: you cannot tell whether it is safe to use. Its history of processing is called [lineage](glossary.html#term-data-lineage), and its terms of use are set by its [licence](glossary.html#term-data-licence).

Two sets of principles guide good practice. The [FAIR principles](glossary.html#term-fair-principles) say data should be Findable, Accessible, Interoperable and Reusable. The CARE principles add that data about communities should bring Collective benefit, respect their Authority to control it, and be handled with Responsibility and Ethics. Both apply to local and traditional knowledge in Seychelles.

## Sharing between agencies

[Interoperability](glossary.html#term-interoperability) means data from different organisations can work together. That needs shared meanings, not just compatible files: the same units, the same names for habitats, the same date format and the same coordinate system. Agree these before merging layers.

Online services follow open [OGC standards](glossary.html#term-ogc-standards). A [WMS](glossary.html#term-wms) sends a picture of a map; a [WFS](glossary.html#term-wfs) sends the actual features you can analyse. Seeing a map image does not mean you may download or reuse the data. For nautical data, the IHO S-100 framework sets how the next generation of digital charts and seabed products are shared. Regional networks, such as OBIS and the IOC Ocean Data and Information System, help connect Seychelles data with the wider Western Indian Ocean. Where internet access is slow, agree how small extracts or offline copies will be shared.

::: {tag="figure"}
```{=html}
<svg viewBox="0 0 480 320" role="img" aria-label="A building with a roof labelled Marine Spatial Data Infrastructure resting on five pillars: governance, standards, people, data and services. The foundation is funding and stewardship. Below are three named roles: custodian, access approver and technical maintainer.">
      <polygon points="30,90 240,20 450,90" fill="#0a1e3a"/>
      <g fill="#1e6aaa">
        <rect x="40" y="98" width="76" height="110"/>
        <rect x="121" y="98" width="76" height="110"/>
        <rect x="202" y="98" width="76" height="110"/>
        <rect x="283" y="98" width="76" height="110"/>
        <rect x="364" y="98" width="76" height="110"/>
      </g>
      <rect x="30" y="214" width="420" height="32" fill="#0a1e3a"/>
      <g fill="#f0f5fa" stroke="#1e6aaa" stroke-width="1.5">
        <rect x="30" y="276" width="130" height="34" rx="4"/>
        <rect x="175" y="276" width="130" height="34" rx="4"/>
        <rect x="320" y="276" width="130" height="34" rx="4"/>
      </g>
      <g font-family="DM Sans, sans-serif" font-size="14" text-anchor="middle">
        <text x="240" y="76" fill="#ffffff" font-weight="500">Marine Spatial Data Infrastructure</text>
        <g fill="#ffffff" font-size="13">
          <text x="78" y="158">Governance</text>
          <text x="159" y="158">Standards</text>
          <text x="240" y="158">People</text>
          <text x="321" y="158">Data</text>
          <text x="402" y="158">Services</text>
        </g>
        <text x="240" y="235" fill="#ffffff">Funding and stewardship</text>
        <text x="240" y="266" fill="#4a5a6a" font-size="12">Named roles for every dataset</text>
        <g fill="#0a1e3a" font-size="13">
          <text x="95" y="298">Custodian</text>
          <text x="240" y="298">Access approver</text>
          <text x="385" y="298">Technical maintainer</text>
        </g>
      </g>
    </svg>
```

[An MSDI rests on five pillars and a foundation of funding and stewardship. Each dataset also needs named people responsible for it.]{tag="figcaption"}
:::

::: practice
[Common mistakes]{.practice-label tag="div"}

- Treating a new data portal as if it solves who owns, updates and pays for the data.
- Assuming you may reuse data because you can see it on an online map.
- Using a global copy of national data without checking it is the latest version.
- Merging layers from two agencies before agreeing units, names and coordinate systems.
- Publishing sensitive data, such as vessel positions, just to show openness.
:::

## Check your understanding

::: {tag="details"}
[A donor-funded project built a marine data portal that will close when the project ends. What should have been agreed at the start?]{tag="summary"}

Who the national custodian is, where the data will be kept afterwards, who pays for upkeep, and how the national institution gets all its data back. These exit arrangements protect the data when funding stops.
:::

::: {tag="details"}
[You can view a habitat layer through a WMS service. Does that mean you can download it and use it in your report?]{tag="summary"}

No. A WMS only sends a picture of the map. Check the licence and ask the custodian for access to the features, for example through a WFS or a file, before using the data.
:::

::: {tag="details"}
[Two agencies want to merge their reef maps, but one uses "coral reef" and the other "hard coral". What should they do first?]{tag="summary"}

Agree shared definitions before merging. They need a common list of habitat names, along with the same units, date format and coordinate system, or the combined map will mislead.
:::

::: {tag="details"}
[A dataset arrives with no information about who made it, when or how. Should you use it?]{tag="summary"}

Only with great care, and not for an important decision. Without metadata you cannot judge its quality or licence. Try to trace its source and custodian first.
:::

::: practice
[Practice]{.practice-label tag="div"}

List the layers you use for one task. For each, record the custodian, the licence, whether you may share it, how sensitive it is and how often it is updated. Then draft who should look after one key layer in future.

Use [Workbook exercise 02: Source and rights register](exercises.html#exercise-02) and [Workbook exercise 05: National Agreement](exercises.html#exercise-05).
:::

::: practice
[Practitioner details]{.practice-label tag="div"}

Metadata profiles, licences, exchange standards including S-100, and the contents of a stewardship agreement.

[Open the practitioner details for Knowledge Cluster 4 →](cluster-4-msdi-practitioner.html)
:::

::: references
## Factsheets and briefs

- [Factsheet: Metadata and licences](factsheets.html#fs-metadata)
- [Brief: Fair access to ocean data for island communities](brief-ocean-data-access.html)
- [Brief: Marine data for emergency response](briefs.html#br-emergency)
- [Brief: Keeping national marine data under national control](briefs.html#br-data-control)
:::

::: references
## References

- [IHO Marine Spatial Data Infrastructures Working Group](https://iho.int/en/msdiwg){target="_blank" rel="noopener"}
- [IHO standards and specifications, including S-100](https://iho.int/en/standards-and-specifications){target="_blank" rel="noopener"}
- [OGC standards](https://www.ogc.org/standards/){target="_blank" rel="noopener"}
- [GO FAIR: FAIR principles](https://www.go-fair.org/fair-principles/){target="_blank" rel="noopener"}
- [CARE Principles for Indigenous Data Governance (Carroll et al., 2020)](https://doi.org/10.5334/dsj-2020-043){target="_blank" rel="noopener"}
- [Ocean Biodiversity Information System (OBIS)](https://obis.org/){target="_blank" rel="noopener"}
:::

[[← Knowledge Cluster 3: Data Types and Quality](cluster-3-data-quality.html) [Practical Cluster: From Data to Decisions →](cluster-5-decisions.html)]{.journey-nav tag="nav" aria-label="Practitioner journey"}
::::
