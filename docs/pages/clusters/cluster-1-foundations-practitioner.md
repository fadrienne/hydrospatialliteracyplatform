---
# Source for cluster-1-foundations-practitioner.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-1-foundations-practitioner.html
section: clusters
title: "Hydrospatial Foundations: Practitioner details"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/cluster-1.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
converted_from: cluster-1-foundations-practitioner.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 1 · Practitioner details]{.cluster-tag tag="div"}

# Hydrospatial Foundations: practitioner details

[Reference systems, vertical datums and a reproducible workflow for preparing marine and coastal data in Seychelles.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
[Who this page is for]{.practice-label tag="div"}

GIS officers, surveyors, analysts and consultants who prepare, combine or check spatial data for marine and coastal work in Seychelles.

New to this topic? Start with the [Knowledge Cluster 1 overview](cluster-1-foundations.html).
:::

## Specify the spatial question

Record four things before choosing any product: the decision and its owner, the spatial extent, the minimum feature size that matters and the acceptable uncertainty. Include the outer islands when an analysis is national. The Seychelles EEZ extends roughly from 0.5°S to 12.8°S and from 43°E to 59.5°E, so a bounding box clipped to the Inner Islands silently drops most of it.

Match the analysis unit to the decision. The Seychelles Marine Spatial Plan used hexagonal planning units of 1 km² in water up to 200 m deep and 50 km² in deeper water. That suits national zoning but not a harbour approach, a mooring field or a coastal defence, which need metre-scale detail. Record where imported products leave gaps; a gap is missing evidence, not evidence of absence. Treat national survey holdings and documented local knowledge as evidence alongside global products.

## Horizontal reference systems

For every layer, record the datum, coordinate order, units and projection, taken from the metadata rather than assumed. Common systems in Seychelles work include:

1. WGS 84 geographic coordinates (EPSG:4326). The official axis order is latitude then longitude, but many tools and file formats use longitude then latitude. Check before exchanging coordinates as text.
2. WGS 84 / UTM zones 38S, 39S and 40S (EPSG:32738, 32739 and 32740). The Inner Islands lie in zone 40; the Amirantes, Farquhar and Aldabra groups lie further west in zones 39 and 38.
3. Mahé 1971 (EPSG:4256), a legacy geodetic datum found on older maps and survey records. Moving data between Mahé 1971 and WGS 84 needs a documented datum transformation; look up the available transformations and their stated accuracy in the EPSG registry.

Do not calculate areas or distances in degrees. For EEZ-wide area statistics use an equal-area projection, as the Seychelles Marine Spatial Plan atlas maps do; a single UTM zone distorts areas far from its central meridian. Assigning a CRS label never transforms coordinates. Record the transformation used (for example its EPSG code or PROJ pipeline) and the software version.

## Vertical references

GNSS receivers report ellipsoidal height (h). Land elevation models usually give orthometric height (H) above a geoid model; the Copernicus DEM, for example, uses the EGM2008 geoid. The two are linked by the geoid separation N, so that h is approximately H + N, provided both use compatible ellipsoids and conventions. A global geoid model is not a substitute for a documented local vertical transformation where one exists.

Charted depths refer to chart datum, a low-water level chosen so that the actual depth is rarely less than charted. Mean sea level is derived from tide gauge records over a stated period (the tidal epoch); for Mahé, the Pointe La Rue gauge record is held by the Permanent Service for Mean Sea Level. Global bathymetric grids are nominally referenced to mean sea level but compile sources with mixed or poorly known vertical references. Record each source's reference surface and sign convention (depth positive down or elevation positive up), and carry unresolved differences into the uncertainty statement.

## Reproducible workflow

1. State the intended use, decision scale and acceptable uncertainty.
2. Record each source's version, horizontal CRS, vertical reference, units and access date.
3. Check axis order, land masks, sign conventions and nodata values.
4. Transform using a documented operation; keep the original files untouched.
5. Inspect known positions (survey marks, charted features, tide gauge) and quantify the remaining misalignment.
6. Report what the evidence supports and what needs a local survey.

::: practice
[Worked example]{.practice-label tag="div"}

A coastal team wants one land-and-sea surface around Mahé, combining the Copernicus DEM on land with GEBCO offshore.

1\. The DEM gives heights above the EGM2008 geoid; GEBCO gives depths nominally relative to mean sea level, with mixed sources. 2. Both are on WGS 84 horizontally, but GEBCO's cells are about 450 m wide at the equator and the DEM's about 30 m. 3. Near the shore the two surfaces may disagree by metres, and GEBCO's nearshore cells may be predicted rather than measured. 4. The merged surface can show general land and sea relief for a regional map. It cannot show safe navigable depth or detailed flood extent; those need local surveys and a documented vertical link to chart datum.
:::

::: practice
[Checklist]{.practice-label tag="div"}

- Source horizontal CRS, axis order and units recorded from metadata.
- Vertical datum, tidal epoch and geoid model recorded, or stated as unknown.
- Target CRS and transformation method (code or pipeline) recorded.
- Software and version recorded; originals kept.
- Residual misalignment measured against known points.
- Statement of what the result cannot support.
:::

::: practice
[Apply it]{.practice-label tag="div"}

Record your work in [Workbook exercise 03: Quality and coverage worksheet](exercises.html#exercise-03).
:::

::: references
## Standards and references

- [EPSG Geodetic Parameter Dataset](https://epsg.org/){target="_blank" rel="noopener"}
- [PROJ coordinate transformation software](https://proj.org/){target="_blank" rel="noopener"}
- [IHO standards and specifications](https://iho.int/en/standards-and-specifications){target="_blank" rel="noopener"}
- [Permanent Service for Mean Sea Level (PSMSL)](https://psmsl.org/){target="_blank" rel="noopener"}
- [NOAA: tidal datums explained](https://tidesandcurrents.noaa.gov/datum_options.html){target="_blank" rel="noopener"}
- [GEBCO data products](https://www.gebco.net/){target="_blank" rel="noopener"}
- [Seychelles Marine Spatial Plan Initiative](https://seymsp.com/){target="_blank" rel="noopener"}
:::

[[← Back to Knowledge Cluster 1](cluster-1-foundations.html) [Practitioner guides →](practitioner-guides.html)]{.journey-nav tag="nav" aria-label="Back to cluster"}
::::
