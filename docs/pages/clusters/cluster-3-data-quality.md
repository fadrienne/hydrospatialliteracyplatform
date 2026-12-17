---
# Source for cluster-3-data-quality.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-3-data-quality.html
section: clusters
title: "Data Types and Quality"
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
converted_from: cluster-3-data-quality.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 3]{.cluster-tag tag="div"}

# Data Types and Quality

[How to recognise the kind of data you have, what it really measures, and whether it is good enough for the job.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
Marine data comes in many forms: survey points, habitat maps, satellite images, temperature grids and vessel tracks. Each form is good at some things and poor at others, and none of them is perfect. A satellite image with small pixels can still put a reef in the wrong place. A vessel tracking map can look busy and still miss most of the small boats that fish around Seychelles. This cluster helps you recognise what type of data you have, what it actually measures, and how to judge its quality. The aim is simple: to know whether the data is good enough for the decision you need to make, and to say clearly what it cannot tell you.
:::

*Is it good enough for this purpose?*

## What you will be able to do

1. Distinguish raster and vector data and their common file formats.
2. Explain the difference between resolution and accuracy.
3. Identify what a satellite or tracking product does not show.
4. Judge whether a dataset is fit for a stated purpose.

## Two ways to store the world

Most spatial data is either [vector](glossary.html#term-vector) or [raster](glossary.html#term-raster). Vector data stores points, lines and shapes, such as dive survey sites, a coastline or a protected-area boundary. Raster data stores a grid of cells, each with a value, such as depth, temperature or a satellite image.

The same reef off Praslin could appear as survey points, a habitat polygon, a depth grid and a satellite picture. Each tells you something different. Common formats include [shapefile](glossary.html#term-shapefile) and [GeoJSON](glossary.html#term-geojson) for vector data, and [GeoTIFF](glossary.html#term-geotiff) and [NetCDF](glossary.html#term-netcdf) for grids. Knowing which type you have tells you what questions it can answer.

## What the sensor really sees

[Remote sensing](glossary.html#term-remote-sensing) means measuring from a distance, usually from satellites. A satellite does not see chlorophyll or depth directly. It measures light or heat, and a computer model turns that signal into an estimate. Near Mahé, clouds, sun glare, sediment from rivers and a bright shallow seabed can all upset [ocean colour](glossary.html#term-ocean-colour) estimates that work well offshore.

That is why [ground truth](glossary.html#term-ground-truth) matters: observations in the water, used to check what the satellite product says. Providers also add [quality flags](glossary.html#term-quality-flag) to mark values that failed their checks. Read what each flag means for that product, because the same number can mean different things in different datasets.

## Resolution is not accuracy

[Resolution](glossary.html#term-resolution) is the level of detail: how small the cells are, how often data is collected, or how many colour bands a sensor records. Accuracy is how close the data is to the truth. A grid with small cells can still be in the wrong place or have the wrong values.

Making cells smaller after the fact, called resampling, does not add information. It only divides the same blocky picture into more pieces, as the diagram shows. Time works the same way: a monthly average and a single afternoon field visit do not describe the same moment, even if they cover the same reef.

## Vessel tracks and local knowledge

Two systems track vessels. The Automatic Identification System ([AIS](glossary.html#term-ais)) broadcasts ship positions openly, but many small boats do not carry it, and signals are sometimes lost. Vessel Monitoring Systems (VMS) report licensed fishing vessels to the authorities and are usually confidential. An empty AIS map is therefore not proof that no one fishes there. Around Seychelles, much artisanal fishing is invisible to both systems.

Fishers, divers and coastal communities often know things no dataset records. Their knowledge is evidence too. Record who shared it, when, how it was collected and with what consent, and credit it like any other source.

::: {tag="figure"}
```{=html}
<svg viewBox="0 0 480 230" role="img" aria-label="Three panels: a reef outline, the same reef captured by a coarse grid, and the coarse grid resampled to smaller cells, which keeps the same blocky shape.">
      <g transform="translate(10,20)">
        <rect x="0" y="0" width="140" height="140" fill="#87ceeb" fill-opacity="0.35" stroke="#d4dde6"/>
        <path d="M50,14 C75,4 98,20 112,40 C120,55 100,70 92,78 C100,92 118,100 110,118 C98,130 70,118 64,100 C58,84 30,82 30,60 C30,40 32,22 50,14 Z" fill="#e8921e" fill-opacity="0.85" stroke="#a35f0a" stroke-width="1.5"/>
      </g>
      <g transform="translate(170,20)">
        <rect x="0" y="0" width="140" height="140" fill="#87ceeb" fill-opacity="0.35" stroke="#d4dde6"/>
        <rect x="28" y="28" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="28" y="56" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="0" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="28" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="56" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="84" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="84" y="28" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="84" y="56" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="84" y="84" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <line x1="28" y1="0" x2="28" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="28" x2="140" y2="28" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="56" y1="0" x2="56" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="56" x2="140" y2="56" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="84" y1="0" x2="84" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="84" x2="140" y2="84" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="112" y1="0" x2="112" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="112" x2="140" y2="112" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M50,14 C75,4 98,20 112,40 C120,55 100,70 92,78 C100,92 118,100 110,118 C98,130 70,118 64,100 C58,84 30,82 30,60 C30,40 32,22 50,14 Z" fill="none" stroke="#e8921e" stroke-width="2" stroke-dasharray="4 3"/>
      </g>
      <g transform="translate(330,20)">
        <rect x="0" y="0" width="140" height="140" fill="#87ceeb" fill-opacity="0.35" stroke="#d4dde6"/>
        <rect x="28" y="28" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="28" y="56" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="0" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="28" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="56" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="56" y="84" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="84" y="28" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="84" y="56" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <rect x="84" y="84" width="28" height="28" fill="#1a5a90" fill-opacity="0.85"/>
        <line x1="14" y1="0" x2="14" y2="140" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="0" y1="14" x2="140" y2="14" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="28" y1="0" x2="28" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="28" x2="140" y2="28" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="42" y1="0" x2="42" y2="140" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="0" y1="42" x2="140" y2="42" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="56" y1="0" x2="56" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="56" x2="140" y2="56" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="70" y1="0" x2="70" y2="140" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="0" y1="70" x2="140" y2="70" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="84" y1="0" x2="84" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="84" x2="140" y2="84" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="98" y1="0" x2="98" y2="140" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="0" y1="98" x2="140" y2="98" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="112" y1="0" x2="112" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="0" y1="112" x2="140" y2="112" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="126" y1="0" x2="126" y2="140" stroke="#ffffff" stroke-width="0.7"/>
        <line x1="0" y1="126" x2="140" y2="126" stroke="#ffffff" stroke-width="0.7"/>
        <path d="M50,14 C75,4 98,20 112,40 C120,55 100,70 92,78 C100,92 118,100 110,118 C98,130 70,118 64,100 C58,84 30,82 30,60 C30,40 32,22 50,14 Z" fill="none" stroke="#e8921e" stroke-width="2" stroke-dasharray="4 3"/>
      </g>
      <g font-family="DM Sans, sans-serif" font-size="14" fill="#0a1e3a" text-anchor="middle">
        <text x="80" y="184">The real reef</text>
        <text x="240" y="184">Coarse grid</text>
        <text x="400" y="184">Resampled grid</text>
        <text x="80" y="204" font-size="12" fill="#4a5a6a">Actual shape</text>
        <text x="240" y="204" font-size="12" fill="#4a5a6a">Large cells, blocky shape</text>
        <text x="400" y="204" font-size="12" fill="#4a5a6a">Smaller cells, same shape</text>
      </g>
    </svg>
```

[Smaller cells do not create detail. Resampling a coarse grid divides the same blocky shape into more pieces; only new measurements can show the reef's real outline.]{tag="figcaption"}
:::

::: practice
[Common mistakes]{.practice-label tag="div"}

- Assuming small pixels mean the data is accurate. Detail and correctness are different things.
- Resampling a coarse grid and presenting it as higher-resolution data.
- Reading an empty AIS map as proof that no fishing happens there.
- Using a satellite estimate near the coast without checking quality flags or local observations.
- Ignoring local knowledge because it is not in a standard file format.
:::

## Check your understanding

::: {tag="details"}
[A consultant delivers a "10 m resolution" habitat map made by resampling a 100 m product. Is it a 10 m map?]{tag="summary"}

No. Resampling divides each 100 m cell into smaller cells with the same value. The detail is still that of the 100 m product. Ask for the original resolution and the source data.
:::

::: {tag="details"}
[A chlorophyll map shows unusually high values in a bay on Mahé after heavy rain. What might explain this, apart from a plankton bloom?]{tag="summary"}

Sediment carried by rivers, a shallow bright seabed or cloud edges can all make the satellite estimate too high. Check the quality flags and, if possible, compare with water samples.
:::

::: {tag="details"}
[An AIS density map shows almost no activity around a group of small islands. A planner wants to use this to say the area is not fished. What do you advise?]{tag="summary"}

Advise against it. Many artisanal boats do not carry AIS and signals can be missed. Check VMS records through the fisheries authority and talk to local fishers before drawing any conclusion.
:::

::: {tag="details"}
[You have a monthly sea surface temperature map and one day of diver temperature readings from the same reef. Can you combine them directly?]{tag="summary"}

Not directly. They describe different times and depths. Use the diver readings to check the satellite product for that day, and state clearly what each one represents.
:::

::: practice
[Practice]{.practice-label tag="div"}

Choose one dataset you rely on, such as a sea surface temperature product or a habitat map. Record its acquisition dates, resolution, known accuracy, quality flags and gaps, then rate it against the decision it is meant to support.

Use [Workbook exercise 03: Quality and coverage worksheet](exercises.html#exercise-03) and [Workbook exercise 04: Fitness-for-purpose rubric](exercises.html#exercise-04).
:::

::: practice
[Practitioner details]{.practice-label tag="div"}

Processing levels, satellite products near the coast, quality flags, vessel data and recording local knowledge, with a worked fitness-for-purpose rating.

[Open the practitioner details for Knowledge Cluster 3 →](cluster-3-data-quality-practitioner.html)
:::

::: references
## Factsheets and briefs

- [Factsheet: Coordinate reference systems in Seychelles](factsheets.html#fs-coordinate-systems)
- [Factsheet: Reading the GEBCO grid](factsheets.html#fs-gebco)
- [Factsheet: Fitness for purpose](factsheets.html#fs-fitness)
- [Brief: Shoreline change and coastal protection](briefs.html#br-coastal)
- [Brief: Spatial evidence for fisheries measures](briefs.html#br-fisheries)
- [Brief: Mapping blue carbon habitats](briefs.html#br-blue-carbon)
:::

::: references
## References

- [NASA Ocean Color data](https://oceancolor.gsfc.nasa.gov/){target="_blank" rel="noopener"}
- [Group for High Resolution Sea Surface Temperature (GHRSST)](https://www.ghrsst.org/){target="_blank" rel="noopener"}
- [Argo data guidance and quality control](https://argo.ucsd.edu/data/){target="_blank" rel="noopener"}
- [Global Fishing Watch](https://globalfishingwatch.org/){target="_blank" rel="noopener"}
- [OGC standards for spatial data formats and services](https://www.ogc.org/standards/){target="_blank" rel="noopener"}
:::

[[← Knowledge Cluster 2: Seabed and Water Column](cluster-2-seabed.html) [Knowledge Cluster 4: Marine Spatial Data Infrastructure →](cluster-4-msdi.html)]{.journey-nav tag="nav" aria-label="Practitioner journey"}
::::
