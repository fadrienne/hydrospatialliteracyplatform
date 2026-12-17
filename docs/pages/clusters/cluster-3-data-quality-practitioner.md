---
# Source for cluster-3-data-quality-practitioner.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-3-data-quality-practitioner.html
section: clusters
title: "Data Types and Quality: Practitioner details"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/cluster-3.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
converted_from: cluster-3-data-quality-practitioner.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 3 · Practitioner details]{.cluster-tag tag="div"}

# Data Types and Quality: practitioner details

[Processing levels, satellite products, quality flags, vessel data and provenance records for judging fitness for purpose.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
[Who this page is for]{.practice-label tag="div"}

Analysts, GIS officers and scientists who select, filter and combine marine datasets and write quality statements for briefings.

New to this topic? Start with the [Knowledge Cluster 3 overview](cluster-3-data-quality.html).
:::

## Know the processing level

Satellite products are issued at processing levels. Level 2 gives geophysical values (such as chlorophyll or sea surface temperature) for each pixel of a single overpass. Level 3 grids and averages Level 2 data over time. Level 4 fills gaps using models or analysis, so some values are estimates rather than observations. Record the product name, version, algorithm and level, and check whether the algorithm changed between years before reading a difference as real environmental change.

## Satellite products near the coast

Ocean colour retrievals need atmospheric correction and are affected by cloud, sun glint, river sediment and bright shallow seabed, all common around Mahé and Praslin. Apply the provider's Level 2 flags and compare with water samples where possible. Sea surface temperature products measure different layers: skin, subskin or foundation temperature. NOAA OISST is a daily 0.25° analysis; GHRSST MUR is a gap-filled foundation SST on a 0.01° grid, so cloudy days are interpolated. Use the analysis error fields where they are supplied.

Satellite-derived bathymetry needs independent calibration and validation within suitable water clarity, seabed type and depth. Keep training and validation points separate, report error by depth band and state where the model should not be applied. The Copernicus Marine coastal product records which method produced each pixel; carry that information forward.

## Resolution, support and time

Resolution covers spatial, temporal and spectral detail. Pixel size does not establish positional accuracy or the smallest reliably detected feature. Resampling adds cells, not information. Preserve each product's original support (the area and time a value represents) and observation interval. Do not combine a monthly regional mean with a one-day field visit as if they sampled the same event. Document how cloud, missing data and seasonal sampling affect any comparison.

## Quality flags and provenance

A quality flag encodes checks specific to a dataset and variable, and the same number can mean different things in different products. For Argo, the common QC flags are 1 (good), 2 (probably good), 3 (probably bad), 4 (bad), 8 (estimated) and 9 (missing); combine them with the profile's data mode. Apply filters explicitly, count excluded observations and keep the selection rules with the result.

A minimum quality note includes source and version, acquisition period, spatial support, horizontal and vertical references, processing steps, uncertainty, validation and missing-data treatment.

## Vessel data

AIS is mandatory for larger ships under international rules (SOLAS) and voluntary for many smaller craft; reception from shore stations and satellites is incomplete and positions can be wrong or spoofed. Apparent fishing maps add a model on top of this incomplete record. VMS reports licensed fishing vessels to the fisheries authority and is usually confidential. Around Seychelles, much artisanal fishing appears in neither system. State the observation period and coverage, aggregate tracks to protect identifiable vessels and commercially sensitive information, and use controlled access where needed.

## Local knowledge as data

Participatory mapping can fill gaps where activities have no licence or reporting system. The Seychelles Marine Spatial Plan used paper charts, GeoPDF maps and online sketch tools, with safeguards for confidential information. Record who contributed, when, by what method, at what scale and with what consent, and agree how the information may be shared and credited.

::: practice
[Worked example]{.practice-label tag="div"}

A coral-monitoring briefing uses OISST, MODIS chlorophyll and a reef habitat map. Rated with the workbook's 0 to 3 rubric: provenance 3 (versions recorded); spatial coverage 1 (0.25° SST is coarse for individual reefs); temporal coverage 2; reference compatibility 2; uncertainty documentation 1 (no error stated for the habitat map); legal reuse 3; reproducibility 2. Supported: regional heat stress during the period. Not supported: whether a particular reef bleached; that needs in-water surveys.
:::

::: practice
[Checklist]{.practice-label tag="div"}

- Product, version, algorithm and processing level recorded.
- Acquisition dates, resolution and support recorded.
- Flags applied, excluded counts reported, rules kept.
- Positional and value uncertainty stated, with validation evidence.
- Coverage gaps, including outer islands and small vessels, named.
- Resolution compared with the decision scale.
:::

::: practice
[Apply it]{.practice-label tag="div"}

Record your work in [Workbook exercise 03: Quality and coverage worksheet](exercises.html#exercise-03) and rate it with [Workbook exercise 04: Fitness-for-purpose rubric](exercises.html#exercise-04).
:::

::: references
## Standards and references

- [NASA Ocean Color data and flags](https://oceancolor.gsfc.nasa.gov/){target="_blank" rel="noopener"}
- [Group for High Resolution Sea Surface Temperature (GHRSST)](https://www.ghrsst.org/){target="_blank" rel="noopener"}
- [Argo data guidance and quality control](https://argo.ucsd.edu/data/){target="_blank" rel="noopener"}
- [IMO: Automatic Identification Systems](https://www.imo.org/en/OurWork/Safety/Pages/AIS.aspx){target="_blank" rel="noopener"}
- [Global Fishing Watch](https://globalfishingwatch.org/){target="_blank" rel="noopener"}
- [Copernicus Marine global coastal satellite-derived bathymetry](https://data.marine.copernicus.eu/product/BATHYMETRY_GLO_PHY_COASTAL_L4_MY_016_001/description){target="_blank" rel="noopener"}
:::

[[← Back to Knowledge Cluster 3](cluster-3-data-quality.html) [Practitioner guides →](practitioner-guides.html)]{.journey-nav tag="nav" aria-label="Back to cluster"}
::::
