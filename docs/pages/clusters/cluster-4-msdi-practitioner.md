---
# Source for cluster-4-msdi-practitioner.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-4-msdi-practitioner.html
section: clusters
title: "Marine Spatial Data Infrastructure: Practitioner details"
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
converted_from: cluster-4-msdi-practitioner.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 4 · Practitioner details]{.cluster-tag tag="div"}

# Marine Spatial Data Infrastructure: practitioner details

[Metadata, licences, exchange standards and stewardship agreements for sharing marine data between Seychelles institutions.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
[Who this page is for]{.practice-label tag="div"}

Data managers, GIS officers, project leads and legal or policy staff who publish, exchange or look after marine data.

New to this topic? Start with the [Knowledge Cluster 4 overview](cluster-4-msdi.html).
:::

## Map the institutional landscape

List the institutions that collect, approve, maintain and use each dataset you rely on. In Seychelles these include, for example, the fisheries authority, the maritime safety authority and its hydrographic office, the parks authority, the environment ministry, the marine spatial planning agency, research institutes and international partners. Names and mandates change, so confirm them against the current government directory. Distinguish technical hosting from legal control: a file on an overseas server, or a dataset collected by a foreign project, is not automatically under national authority. Check contracts, licences, decision rights, access dependencies and exit options. Research permits commonly require that data and samples are shared with the national authority; check the conditions attached to any research in Seychelles waters.

## Minimum metadata

Describe each dataset to an agreed profile such as ISO 19115. At minimum record: title and identifier, custodian and contact, version, spatial and temporal extent, horizontal and vertical references, methods and lineage, quality and uncertainty, licence, sensitivity, access route and update schedule. Use a persistent identifier (such as a DOI) where available, and distinguish a catalogue page from a download endpoint. A metadata record for a controlled dataset can remain publicly discoverable without exposing the data itself.

## Licences and reuse

Read the licence before combining data. Common licences include Creative Commons Attribution (CC BY), which allows reuse with credit; non-commercial variants (CC BY-NC), which restrict commercial use; and the Open Database Licence (ODbL) used by OpenStreetMap, which requires derived databases to be shared alike. Combined products inherit the most restrictive conditions. Keep the licence and required attribution attached to every export, and record redistribution rights separately from viewing rights.

## Interoperable exchange

Agree units, controlled vocabularies (for example habitat class names), date formats (ISO 8601), geometry types, identifiers and coordinate systems before merging layers. Validate geometry and CRS at each exchange. OGC services include WMS for rendered maps, WFS and OGC API Features for vector features and WCS for grids; service access depends on configuration and permissions. Document API limits, authentication and who maintains the service. For hydrographic products, the IHO S-100 framework defines the next generation of exchange standards, including S-101 for electronic navigational charts and S-102 for bathymetric surfaces. For low-bandwidth users, provide clipped extracts in a single-file format such as GeoPackage, with checksums and a readme.

## Stewardship and access

For each shared dataset, name the custodian, access approver, technical maintainer and escalation contact. Set an update cycle, archive procedure, backup location and recurring budget. Define how partners report and correct errors, and how the national institution retrieves its records if a project or hosting agreement ends. Classify access as public, registered, controlled or withheld with justification, and record the authority for each restriction. The Seychelles Marine Spatial Plan relies on a spatial data catalogue, a data manager and data sharing agreements to keep its layers current between reviews; the same pattern suits other national datasets.

::: practice
[Worked example]{.practice-label tag="div"}

A survey team shares a habitat layer with a planning authority. The one-page agreement names the authoritative version and its identifier; permits use for planning and environmental assessment but not resale; requires the acknowledgement "Habitat data: \[survey team\], \[year\], used under agreement"; sets an annual update through the custodian, who logs changes; and removes exact locations of sensitive species from the shared copy, keeping them under controlled access.
:::

::: practice
[Checklist]{.practice-label tag="div"}

- Custodian, access approver, technical maintainer and backup owner named.
- Metadata complete to the agreed profile, with lineage.
- Licence, attribution and redistribution rights recorded.
- Access class and its authority recorded; sensitive fields handled.
- Hosting location, retention, update schedule and recurring cost agreed.
- Exit arrangement: how the national institution gets its data back.
:::

::: practice
[Apply it]{.practice-label tag="div"}

Record your work in [Workbook exercise 02: Source and rights register](exercises.html#exercise-02) and [Workbook exercise 05: National Agreement](exercises.html#exercise-05).
:::

::: references
## Standards and references

- [IHO Marine Spatial Data Infrastructures Working Group](https://iho.int/en/msdiwg){target="_blank" rel="noopener"}
- [IHO standards and specifications, including S-100](https://iho.int/en/standards-and-specifications){target="_blank" rel="noopener"}
- [OGC standards](https://www.ogc.org/standards/){target="_blank" rel="noopener"}
- [ISO 19115-1 Geographic information: metadata](https://www.iso.org/standard/53798.html){target="_blank" rel="noopener"}
- [Creative Commons licences](https://creativecommons.org/licenses/){target="_blank" rel="noopener"}
- [GO FAIR: FAIR principles](https://www.go-fair.org/fair-principles/){target="_blank" rel="noopener"}
- [CARE Principles for Indigenous Data Governance (Carroll et al., 2020)](https://doi.org/10.5334/dsj-2020-043){target="_blank" rel="noopener"}
:::

[[← Back to Knowledge Cluster 4](cluster-4-msdi.html) [Practitioner guides →](practitioner-guides.html)]{.journey-nav tag="nav" aria-label="Back to cluster"}
::::
