---
# Source for cluster-2-seabed-practitioner.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-2-seabed-practitioner.html
section: clusters
title: "Seabed and Water Column: Practitioner details"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/cluster-2.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
converted_from: cluster-2-seabed-practitioner.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 2 · Practitioner details]{.cluster-tag tag="div"}

# Seabed and Water Column: practitioner details

[Checking gridded bathymetry, specifying surveys, correcting the measurement chain and handling water-column observations.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
[Who this page is for]{.practice-label tag="div"}

Hydrographic surveyors, GIS officers, oceanographers and analysts who use or commission seabed and water-column data in Seychelles.

New to this topic? Start with the [Knowledge Cluster 2 overview](cluster-2-seabed.html).
:::

## Interrogate gridded bathymetry

GEBCO_2026 is a global grid at 15 arc-seconds, about 450 m at the equator. Cell spacing describes the output grid, not how densely the seabed was measured. Download the matching Type Identifier (TID) grid, which records the source of each cell. Codes 10 to 17 are direct measurements (single-beam, multibeam, seismic, isolated soundings, chart soundings, lidar, optical and combinations). Code 40 is depth predicted from satellite-derived gravity and code 41 is interpolated. See GEBCO's documentation for the full code list.

Classify the TID grid over your area before using the depths. Across much of the deep EEZ, most cells are predicted. To see where real multibeam lines exist, check the IHO Data Centre for Digital Bathymetry viewer hosted by NOAA NCEI. Where no survey exists, the Seychelles Marine Spatial Plan used published, modelled seafloor geomorphology for deep-water features; state clearly when you do the same.

## Choose the survey method

1. Single-beam echo sounder: one depth below the vessel; adequate for line surveys and checks, leaves gaps between lines.
2. Multibeam echo sounder: full swath coverage; needs calibrated positioning, motion, timing and sound speed. Records backscatter for seabed classification.
3. Side-scan sonar: seabed imagery for objects and texture; not a bathymetric surface on its own.
4. Airborne lidar and satellite-derived bathymetry: shallow, clear water only. The Copernicus Marine global coastal satellite-derived bathymetry product (100 m, released November 2025) gives depths only where conditions allow, records the method used for each pixel and is not for navigation.
5. Crowdsourced bathymetry: depths logged by fishing boats and yachts. Useful for filling gaps when metadata on sensor, position and vertical reference is collected; follow IHO guidance on crowdsourced bathymetry.

## Correct the measurement chain

Acoustic range depends on two-way travel time and sound speed. Record transducer and antenna offsets, vessel draft and squat, positioning corrections, heave, pitch, roll and heading, and timing latency. Run a calibration (patch test) for the multibeam before the survey. Measure surface sound speed at the transducer and take sound speed profiles whenever conditions change, not at a fixed convenient interval; errors show up first at the outer beams of the swath.

Reduce depths to chart datum with observed or predicted tides, or with a GNSS-based vertical reduction where a documented ellipsoid-to-chart-datum separation exists. Run cross-lines to check consistency, keep rejected soundings and processing logs, and propagate uncertainty for each sounding (total propagated uncertainty).

## Survey standards: IHO S-44

IHO S-44 sets minimum standards by survey order. Total vertical uncertainty (TVU) allowed at 95% confidence is calculated as the square root of a² + (b × d)², where d is depth. Typical values from S-44 Edition 6:

1. Exclusive Order: a = 0.15 m, b = 0.0075 (critical areas such as berths and shallow channels).
2. Special Order: a = 0.25 m, b = 0.0075 (areas where underkeel clearance is critical).
3. Order 1a: a = 0.5 m, b = 0.013 (shallower areas where features may be a concern).
4. Order 2: a = 1.0 m, b = 0.023 (deeper areas where a general description is enough).

Horizontal limits and feature detection requirements also differ by order. Check the current edition before writing a specification.

## Water-column observations

A CTD measures conductivity, temperature and pressure; salinity and depth are derived with specified algorithms (TEOS-10 is the current standard). Keep raw files, calibration certificates and quality flags. Argo floats profile temperature and salinity in the upper 2,000 m, at roughly one float per 3° square. For publication, use profiles in delayed or adjusted mode (DATA_MODE "D" or "A") and the \_ADJUSTED variables; Deep Argo and biogeochemical floats are sparse in the Western Indian Ocean.

Before combining sources, set the sampling window, depth range and QC rules. Separate climatologies (such as World Ocean Atlas) from event observations, and remember that reanalyses (such as the Copernicus 1/12° global physics products) are model estimates constrained by observations. Account for monsoon seasons: the northwest monsoon and southeast trades change mixing, currents and surface temperature around the islands.

::: practice
[Worked example]{.practice-label tag="div"}

A survey at 20 m depth. Special Order allows TVU of √(0.25² + (0.0075 × 20)²) = √(0.0625 + 0.0225) ≈ 0.29 m. Order 1a allows √(0.5² + (0.013 × 20)²) = √(0.25 + 0.0676) ≈ 0.56 m. A channel needing Special Order cannot be signed off on a survey that only meets Order 1a, even if the depths look plausible.
:::

::: practice
[Checklist]{.practice-label tag="div"}

- Purpose, area and required S-44 order stated.
- Horizontal and vertical references, and the tide reduction method, stated.
- Offsets, calibration, sound speed plan and cross-lines specified.
- Grid source checked against the TID grid before use.
- Water-column sampling window, depth range and QC rules recorded.
- Deliverables, metadata and archive location agreed.
:::

::: practice
[Apply it]{.practice-label tag="div"}

Record your work in [Workbook exercise 03: Quality and coverage worksheet](exercises.html#exercise-03).
:::

::: references
## Standards and references

- [IHO standards and specifications, including S-44 and crowdsourced bathymetry guidance](https://iho.int/en/standards-and-specifications){target="_blank" rel="noopener"}
- [GEBCO grid and TID grid](https://www.gebco.net/){target="_blank" rel="noopener"}
- [IHO Data Centre for Digital Bathymetry (NOAA NCEI)](https://www.ncei.noaa.gov/iho-data-centre-digital-bathymetry){target="_blank" rel="noopener"}
- [Copernicus Marine global coastal satellite-derived bathymetry](https://data.marine.copernicus.eu/product/BATHYMETRY_GLO_PHY_COASTAL_L4_MY_016_001/description){target="_blank" rel="noopener"}
- [Argo data guidance](https://argo.ucsd.edu/data/){target="_blank" rel="noopener"}
- [TEOS-10](https://www.teos-10.org/){target="_blank" rel="noopener"}
:::

[[← Back to Knowledge Cluster 2](cluster-2-seabed.html) [Practitioner guides →](practitioner-guides.html)]{.journey-nav tag="nav" aria-label="Back to cluster"}
::::
