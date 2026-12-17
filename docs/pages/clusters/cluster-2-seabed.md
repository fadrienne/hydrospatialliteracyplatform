---
# Source for cluster-2-seabed.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-2-seabed.html
section: clusters
title: "Seabed and Water Column"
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
converted_from: cluster-2-seabed.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 2]{.cluster-tag tag="div"}

# Seabed and [Water Column](glossary.html#term-water-column)

[How the seabed and the water above it are measured, and what that tells you about the depth maps and ocean data you use.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
A depth map looks like a fact, but it is the end of a long chain of measurements, corrections and choices. Some parts of it come from a ship that crossed the area last year; other parts were estimated from satellites because no one has ever surveyed there. The same is true of ocean temperature and salinity: a satellite sees only the surface, while instruments lowered from ships or drifting floats see below it. This cluster explains how the seabed and the water column around Seychelles are measured, why most of the seabed is still poorly mapped, and how to tell a real survey from a smooth estimate. Knowing what was actually measured is the first step to knowing whether you can rely on it.
:::

*What was actually measured, and how?*

## What you will be able to do

1. Distinguish a surveyed depth from an estimated or gridded one.
2. Describe how depth is measured and corrected, step by step.
3. Choose a survey method that matches the question.
4. Explain what water-column data can and cannot show.

## Surveys and surfaces are not the same

[Bathymetry](glossary.html#term-bathymetry) is the shape and depth of the seabed. A depth grid, such as the free global GEBCO grid, is a smooth surface built from many sources: ship soundings, older charts and depths predicted from satellite measurements of the sea surface. Where no ship has surveyed, the grid is still filled in, so it looks complete even when it is not.

The size of the grid cells tells you how the surface was drawn, not how often the seabed was measured. Globally, only about a quarter of the seabed has been mapped directly, and the international Seabed 2030 project aims to close that gap. Around the outer islands of Seychelles, large areas still rely on estimates, so always check which parts of a grid come from real soundings.

## How the seabed is measured

Ships measure depth with sound. A single-beam echo sounder measures one point directly below the vessel. A [multibeam echo sounder](glossary.html#term-multibeam-echosounder) sends out a fan of beams and maps a wide strip, or swath, of seabed in one pass. A [side-scan sonar](glossary.html#term-side-scan-sonar) produces pictures of the seabed texture but not reliable depths. In clear, shallow water, aircraft can use laser ([lidar](glossary.html#term-lidar)), and satellites can estimate depth from colour ([satellite-derived bathymetry](glossary.html#term-satellite-derived-bathymetry)).

Sound also reveals what the seabed is made of. The strength of the returning echo, called [backscatter](glossary.html#term-acoustic-backscatter), differs between sand, rock and coral, and helps map [seabed habitats](glossary.html#term-benthic-habitat). These maps still need checking with divers or cameras. Depths recorded by fishing boats and yachts, known as crowdsourced bathymetry, can also help fill gaps when they are collected with care.

## Getting a depth right

An echo sounder measures the time sound takes to reach the seabed and return. To turn that time into a reliable depth, the survey team must know the speed of sound in the water (measured with a [CTD](glossary.html#term-ctd) or [sound speed profile](glossary.html#term-sound-speed-profile)), the vessel's exact position, how the vessel is rolling and pitching, and the height of the tide at that moment. The final depth is then reduced to chart datum, the zero line you met in [Knowledge Cluster 1](cluster-1-foundations.html).

Each step adds a small error, so every depth carries some [uncertainty](glossary.html#term-depth-uncertainty). International standards from the International Hydrographic Organization (IHO S-44) set how small that uncertainty must be for different uses. A harbour approach needs a much stricter survey than a broad habitat study on the Seychelles Bank.

## The water column

The [water column](glossary.html#term-water-column) is everything between the sea surface and the seabed. Satellites measure the surface only, such as sea surface temperature. To see below, scientists use instruments lowered from ships (CTDs), drifting Argo floats and moored sensors. Computer models, called reanalyses, combine these observations into a complete picture, but they are estimates and can miss local detail.

Timing matters as much as place. Seychelles waters change between the northwest monsoon (roughly December to March) and the southeast trade winds (roughly May to October). A long-term average, or climatology, is not the same as conditions during a single event. The warm-water events of 1998 and 2016, which caused severe coral bleaching in Seychelles, would disappear in an average.

::: {tag="figure"}
```{=html}
<svg viewBox="0 0 480 360" role="img" aria-label="A survey vessel sends a fan of sound beams to the seabed. Its position, motion, the speed of sound measured by a CTD cast and the tide are all combined to calculate depth.">
      <rect x="0" y="70" width="480" height="290" fill="#87ceeb" fill-opacity="0.35"/>
      <line x1="0" y1="70" x2="480" y2="70" stroke="#1e82c0" stroke-width="2"/>
      <path d="M170,82 L40,291 L300,280 Z" fill="#1e82c0" fill-opacity="0.18"/>
      <g stroke="#1e82c0" stroke-width="1.2">
        <line x1="170" y1="82" x2="40" y2="291"/>
        <line x1="170" y1="82" x2="105" y2="288"/>
        <line x1="170" y1="82" x2="170" y2="282"/>
        <line x1="170" y1="82" x2="235" y2="270"/>
        <line x1="170" y1="82" x2="300" y2="280"/>
      </g>
      <path d="M0,300 C80,282 140,290 200,276 C260,262 300,286 360,290 C420,295 450,280 480,285 L480,360 L0,360 Z" fill="#d4dde6"/>
      <path d="M0,300 C80,282 140,290 200,276 C260,262 300,286 360,290 C420,295 450,280 480,285" fill="none" stroke="#1a3a6e" stroke-width="2"/>
      <path d="M118,60 L222,60 L210,80 L130,80 Z" fill="#0a1e3a"/>
      <line x1="150" y1="60" x2="150" y2="30" stroke="#0a1e3a" stroke-width="2"/>
      <circle cx="150" cy="28" r="5" fill="#e8921e"/>
      <rect x="182" y="48" width="12" height="12" fill="#e8921e"/>
      <circle cx="170" cy="82" r="4" fill="#e8921e"/>
      <line x1="385" y1="70" x2="385" y2="235" stroke="#0a1e3a" stroke-width="1.2" stroke-dasharray="3 3"/>
      <rect x="378" y="235" width="14" height="22" rx="3" fill="#0a1e3a"/>
      <path d="M450,104 C448,128 430,148 428,172 C426,196 440,212 442,226" fill="none" stroke="#e8921e" stroke-width="2.5"/>
      <g font-family="DM Sans, sans-serif" font-size="14" fill="#0a1e3a">
        <text x="150" y="16" text-anchor="middle">GNSS position</text>
        <text x="200" y="40">Motion sensor</text>
        <text x="170" y="210" text-anchor="middle">Multibeam swath</text>
        <text x="474" y="92" text-anchor="end">Sound speed</text>
        <text x="474" y="252" text-anchor="end">CTD cast</text>
        <text x="20" y="62">Tide</text>
        <text x="240" y="318" text-anchor="middle" font-size="13">Travel time + sound speed + position</text>
        <text x="240" y="338" text-anchor="middle" font-size="13">+ motion + tide = depth</text>
      </g>
      <line x1="32" y1="66" x2="32" y2="76" stroke="#0a1e3a" stroke-width="2"/>
    </svg>
```

[A depth is calculated, not simply read: travel time, sound speed, position, vessel motion and tide all feed into each sounding.]{tag="figcaption"}
:::

::: practice
[Common mistakes]{.practice-label tag="div"}

- Treating a global depth grid as a recent survey. Many cells are estimates, not measurements.
- Reading a small grid cell size as proof of detailed survey coverage.
- Using side-scan sonar images as if they gave depths.
- Comparing a satellite surface temperature with a reading taken 50 m down.
- Using a long-term average to describe what happened during a single bleaching event.
:::

## Check your understanding

::: {tag="details"}
[A global depth grid shows a smooth, detailed seabed around an outer island. Does that mean the area has been surveyed?]{tag="summary"}

Not necessarily. Grids fill gaps with depths predicted from satellite data. Check the grid's source information to see whether real soundings exist there. A smooth surface can hide the fact that no ship has ever measured it.
:::

::: {tag="details"}
[A survey team skipped measuring sound speed because the water "looked the same" all day. What could go wrong?]{tag="summary"}

The depths could be wrong, especially at the edges of a multibeam swath. Sound speed changes with temperature and salinity, which can vary through the day and with depth. Without a sound speed profile the travel times are converted to depth with the wrong speed.
:::

::: {tag="details"}
[You need to know whether bottom water on a reef slope was warm during a bleaching event. Is satellite sea surface temperature enough?]{tag="summary"}

No. Satellites measure the surface only. Water at depth can be cooler or warmer. Look for in-water measurements from the same period, such as loggers on the reef, CTD casts or Argo floats nearby.
:::

::: {tag="details"}
[Which method would you suggest for mapping coral habitat in a shallow, clear lagoon on Praslin, and why?]{tag="summary"}

Lidar or satellite-derived depths can map shallow, clear water quickly, and backscatter or imagery can help classify habitat. Either way, divers or underwater cameras are needed to check what the maps show.
:::

::: practice
[Practice]{.practice-label tag="div"}

Compare a regional depth grid, a sea surface temperature product and a reef habitat map for part of the Seychelles Bank. Note what each one actually measured, at what depth and when, and write one conclusion the data support and one they do not.

Use [Workbook exercise 03: Quality and coverage worksheet](exercises.html#exercise-03).
:::

::: practice
[Practitioner details]{.practice-label tag="div"}

Checking GEBCO source codes, choosing survey methods, correcting the measurement chain, IHO S-44 survey orders and water-column quality control.

[Open the practitioner details for Knowledge Cluster 2 →](cluster-2-seabed-practitioner.html)
:::

::: references
## Factsheets and briefs

- [Factsheet: Reading the GEBCO grid](factsheets.html#fs-gebco)
- [Factsheet: IHO S-44 survey orders](factsheets.html#fs-s44)
- [Brief: Seafloor mapping for fair marine management](brief-seafloor-mapping.html)
- [Brief: Survey evidence for safe navigation](briefs.html#br-navigation)
- [Brief: Spatial evidence for fisheries measures](briefs.html#br-fisheries)
- [Brief: Marine data for emergency response](briefs.html#br-emergency)
:::

::: references
## References

- [GEBCO data products](https://www.gebco.net/){target="_blank" rel="noopener"}
- [The Nippon Foundation-GEBCO Seabed 2030 Project](https://seabed2030.org/){target="_blank" rel="noopener"}
- [IHO standards and specifications, including S-44](https://iho.int/en/standards-and-specifications){target="_blank" rel="noopener"}
- [Argo data guidance](https://argo.ucsd.edu/data/){target="_blank" rel="noopener"}
- [Copernicus Marine Service](https://marine.copernicus.eu/){target="_blank" rel="noopener"}
- [NOAA Coral Reef Watch](https://coralreefwatch.noaa.gov/){target="_blank" rel="noopener"}
:::

[[← Knowledge Cluster 1: Hydrospatial Foundations](cluster-1-foundations.html) [Knowledge Cluster 3: Data Types and Quality →](cluster-3-data-quality.html)]{.journey-nav tag="nav" aria-label="Practitioner journey"}
::::
