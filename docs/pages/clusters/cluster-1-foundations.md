---
# Source for cluster-1-foundations.html. Edit this file, then rebuild the page (see docs/README.md).
output: cluster-1-foundations.html
section: clusters
title: "Hydrospatial Foundations"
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
converted_from: cluster-1-foundations.html (commit 9b51461, 17/12/2026)
---

::: hero
[Knowledge Cluster 1]{.cluster-tag tag="div"}

# [Hydrospatial](glossary.html#term-hydrospatial) Foundations

[How to frame a marine spatial question and keep track of where your data sit, both across the map and up and down.]{.hero-summary tag="p"}

[Last reviewed December 2026]{.meta tag="p"}
:::

:::: {.content tag="main"}
::: practice
Every map, chart and depth grid answers two questions: where is this, and how high or deep is it? Those answers only make sense if you know what they are measured from. Two datasets of Mahé can look perfectly aligned on screen yet sit metres apart, or give depths from different zero lines. This cluster explains what hydrospatial means, why it matters for a country whose territory is more than 99% ocean, and how to set up a question so the data you choose can actually answer it. You will see the difference between position and height, why there is more than one "sea level", and a simple routine for checking data before you combine it. Everything later in the platform builds on this.
:::

*What exactly am I asking, and where is "here"?*

## What you will be able to do

1. Explain what hydrospatial means and why it matters for Seychelles.
2. Define a spatial question by its decision, area, detail and acceptable uncertainty.
3. Distinguish horizontal position from height and depth references.
4. Check a dataset's reference systems before combining it with others.

## What hydrospatial means

Hydrography has long been about measuring the seabed and the water above it to make safe nautical charts. [Hydrospatial](glossary.html#term-hydrospatial) widens that view. It treats the seabed, water column, sea surface and coast as one connected space, and links those observations to the people and institutions who use them for planning, conservation, fisheries and climate adaptation.

For Seychelles this is not abstract. The country has about 455 km² of land and an [exclusive economic zone (EEZ)](glossary.html#term-eez) of about 1.35 million km². Almost every national decision about fishing, tourism, protected areas or coastal works rests on marine spatial data. Hydrospatial literacy is the ability to ask whether that data can support the decision in front of you.

## Start with the question, not the dataset

The same dataset can support one decision and fail another. A free global depth grid describes the Seychelles Bank well enough for a national overview, but it is far too coarse to plan the approach to a harbour in Victoria.

Before you choose any data, write down four things: the decision being made, the area it covers (including the outer islands if it is a national question), the smallest feature that matters, such as a reef channel or a mooring, and how much uncertainty is acceptable. Remember that a gap in a global dataset is not proof that nothing is there. Local knowledge and national survey records are evidence too.

## Position: where on the map

Every coordinate is measured against a model of the Earth called a [datum](glossary.html#term-datum), and most maps then flatten the curved Earth using a projection. Together these make up the [coordinate reference system (CRS)](glossary.html#term-coordinate-reference-system). In Seychelles you will often meet WGS 84 latitude and longitude (used by GPS), UTM zones 38 to 40 South (which give coordinates in metres; the Inner Islands fall in zone 40, the outer islands further west in zones 38 and 39) and older maps on the Mahé 1971 datum. The same reef has different coordinates in each.

Each CRS has an [EPSG code](glossary.html#term-epsg-code), such as EPSG:4326 for WGS 84, which helps software read it correctly. One point matters more than any other: telling software that a layer is in a certain CRS does not move the data. If the label is wrong, the layer stays in the wrong place. Moving data between systems properly is called [reprojection](glossary.html#term-reprojection).

## Height and depth: measured from what?

Heights and depths need a zero line, and there are several to choose from. A satellite positioning ([GNSS](glossary.html#term-gnss)) receiver gives height above the [ellipsoid](glossary.html#term-ellipsoid), a smooth mathematical shape. Land maps usually give height above the [geoid](glossary.html#term-geoid), a surface based on gravity that sits close to [mean sea level](glossary.html#term-mean-sea-level). Nautical charts give depth below [chart datum](glossary.html#term-chart-datum), a low-tide level chosen so that the real water depth is rarely less than the charted figure.

These surfaces can differ by metres or more, so a depth or height means little until you know its reference. On Mahé, long-term sea-level records from the tide gauge at Pointe La Rue help relate these surfaces to each other locally.

::: {tag="figure"}
```{=html}
<svg viewBox="0 0 480 360" role="img" aria-label="Cross-section of an island and the sea showing the ellipsoid, geoid, mean sea level, sea level now, chart datum and seabed, with the heights and depths measured from each">
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#0a1e3a"/></marker>
        <marker id="ah-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#e8921e"/></marker>
        <marker id="ah-ocean" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#1e82c0"/></marker>
      </defs>
      <rect x="150" y="140" width="330" height="220" fill="#87ceeb" fill-opacity="0.35"/>
      <line x1="150" y1="140" x2="480" y2="140" stroke="#1e82c0" stroke-width="2"/>
      <path d="M0,360 L0,190 C40,170 70,70 105,62 C140,70 160,130 175,165 C220,230 280,290 340,300 C400,306 440,296 480,300 L480,360 Z" fill="#d4dde6"/>
      <path d="M163,140 C168,150 171,158 175,165 C220,230 280,290 340,300 C400,306 440,296 480,300" fill="none" stroke="#0a2a52" stroke-width="2"/>
      <line x1="160" y1="162" x2="480" y2="162" stroke="#0a1e3a" stroke-width="1.5" stroke-dasharray="2 4"/>
      <path d="M0,182 C80,172 160,190 240,178 C320,168 400,188 480,176" fill="none" stroke="#1e82c0" stroke-width="2.5"/>
      <line x1="0" y1="110" x2="480" y2="110" stroke="#e8921e" stroke-width="2.5"/>
      <line x1="165" y1="232" x2="480" y2="232" stroke="#0a1e3a" stroke-width="1.5" stroke-dasharray="7 5"/>
      <circle cx="105" cy="62" r="5" fill="#0a2a52"/>
      <line x1="95" y1="110" x2="95" y2="70" stroke="#e8921e" stroke-width="2" marker-end="url(#ah-amber)"/>
      <line x1="120" y1="181" x2="120" y2="70" stroke="#1e82c0" stroke-width="2" marker-end="url(#ah-ocean)"/>
      <line x1="40" y1="113" x2="40" y2="174" stroke="#0a1e3a" stroke-width="1.5" marker-start="url(#ah)" marker-end="url(#ah)"/>
      <line x1="380" y1="234" x2="380" y2="299" stroke="#0a1e3a" stroke-width="2" marker-end="url(#ah)"/>
      <line x1="300" y1="230" x2="300" y2="144" stroke="#0a1e3a" stroke-width="2" marker-end="url(#ah)"/>
      <g font-family="DM Sans, sans-serif" font-size="14" fill="#0a1e3a">
        <text x="105" y="46" text-anchor="middle">Survey mark</text>
        <text x="474" y="103" text-anchor="end">Ellipsoid</text>
        <text x="474" y="134" text-anchor="end">Sea level now</text>
        <text x="474" y="157" text-anchor="end">Mean sea level</text>
        <text x="474" y="198" text-anchor="end">Geoid</text>
        <text x="474" y="226" text-anchor="end">Chart datum</text>
        <text x="474" y="330" text-anchor="end">Seabed</text>
        <text x="374" y="276" text-anchor="end">Depth</text>
        <text x="306" y="214">Tide</text>
        <text x="12" y="262" font-size="13">h: height above ellipsoid</text>
        <text x="12" y="284" font-size="13">H: height above geoid</text>
        <text x="12" y="306" font-size="13">N: geoid separation</text>
        <text x="12" y="340" font-size="12" fill="#4a5a6a">Not to scale</text>
        <text x="80" y="95" font-size="15" font-weight="500">h</text>
        <text x="127" y="140" font-size="15" font-weight="500">H</text>
        <text x="24" y="148" font-size="15" font-weight="500">N</text>
      </g>
    </svg>
```

[The same place can have several heights and depths, depending on which reference surface you measure from: the ellipsoid, the geoid or chart datum.]{tag="figcaption"}
:::

::: practice
[Common mistakes]{.practice-label tag="div"}

- Changing a layer's CRS label to make it line up. The coordinates do not move, so the error is hidden.
- Trusting two layers because they look aligned on screen. They can still be metres apart.
- Subtracting a land elevation grid from a depth grid without checking that both use the same zero line.
- Reading an empty area in a global dataset as proof that no reef, habitat or fishing is there.
- Using a national-scale grid for a site-scale decision such as a harbour approach.
:::

## Check your understanding

::: {tag="details"}
[A colleague sends you a depth grid of the Seychelles Bank with no note about its vertical reference. What do you ask before using it?]{tag="summary"}

Ask what the depths are measured from (chart datum, mean sea level or the ellipsoid) and whether depths are positive downward. Without this you cannot safely combine the grid with tide data or other grids, because their zero lines may differ by metres.
:::

::: {tag="details"}
[Two coastline layers for Praslin do not overlap. Someone fixes this by changing one layer's CRS in the software until they match. What went wrong?]{tag="summary"}

Changing the CRS label does not transform the coordinates. The mismatch is probably a datum or CRS difference, or an error in one source. Find each layer's real CRS in its metadata, reproject properly and check the result against known points.
:::

::: {tag="details"}
[Your GPS height for a survey mark on Mahé differs from the height on the map by several metres. Which one is wrong?]{tag="summary"}

Probably neither. The GPS gives height above the ellipsoid, while the map gives height above the geoid. The difference between the two surfaces is the geoid separation (N in the diagram).
:::

::: {tag="details"}
[You are asked whether a free global depth grid is good enough to plan a mooring in a bay off La Digue. What do you check first?]{tag="summary"}

Start from the question: the smallest feature that matters (the mooring footprint, nearby coral) and the acceptable uncertainty. Then compare that with the grid's cell size and sources. A global grid is usually too coarse and partly predicted, so a local survey is likely needed.
:::

::: practice
[Practice]{.practice-label tag="div"}

Pick two layers you use around Mahé, for example a depth grid and a land elevation model. For each, record the horizontal CRS, the vertical reference, the units and whether depths are positive downward. Then note which questions the combined layers can answer and which would need a local survey.

Use [Workbook exercise 03: Quality and coverage worksheet](exercises.html#exercise-03). To frame the question first, start with [Workbook exercise 01: Decision brief](exercises.html#exercise-01).
:::

::: practice
[Practitioner details]{.practice-label tag="div"}

Reference systems used in Seychelles, vertical datums, transformations and a step-by-step workflow with a worked example.

[Open the practitioner details for Knowledge Cluster 1 →](cluster-1-foundations-practitioner.html)
:::

::: references
## Factsheets and briefs

- [Factsheet: Depth and reference surfaces](factsheets.html#fs-reference-surfaces)
- [Factsheet: Coordinate reference systems in Seychelles](factsheets.html#fs-coordinate-systems)
- [Brief: Shoreline change and coastal protection](briefs.html#br-coastal)
:::

::: references
## References

- [Adrienne, F. and Hains, D. (2023). The Hydrospatial Domain. WIOMSA Newsbrief](article-hydrospatial-domain.html)
- [Seychelles Marine Spatial Plan Initiative](https://seymsp.com/){target="_blank" rel="noopener"}
- [IHO standards and specifications](https://iho.int/en/standards-and-specifications){target="_blank" rel="noopener"}
- [EPSG Geodetic Parameter Dataset](https://epsg.org/){target="_blank" rel="noopener"}
- [Permanent Service for Mean Sea Level (PSMSL)](https://psmsl.org/){target="_blank" rel="noopener"}
- [NOAA: tidal datums explained](https://tidesandcurrents.noaa.gov/datum_options.html){target="_blank" rel="noopener"}
- [GEBCO data products](https://www.gebco.net/){target="_blank" rel="noopener"}
- [PROJ coordinate transformation software](https://proj.org/){target="_blank" rel="noopener"}
:::

[[]{} [Knowledge Cluster 2: Seabed and Water Column →](cluster-2-seabed.html)]{.journey-nav tag="nav" aria-label="Practitioner journey"}
::::
