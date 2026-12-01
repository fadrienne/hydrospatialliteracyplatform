# KC1 practitioner source text

Original technical text from cluster-1-foundations.html (before the Phase 2 rewrite). Source material for the KC1 practitioner details page (Phase 5).

## Define the spatial question

 A Seychelles marine dataset can support one decision and fail another. A regional grid may describe the Seychelles Bank while missing the detail needed for a harbour approach. Define the decision, spatial extent, minimum feature size and acceptable uncertainty before choosing a product. Include the outer islands when a national analysis requires them.
 Hydrospatial work joins observations to the institutions that maintain and use them. Treat local knowledge and national survey holdings as evidence alongside global products. Record where imported products leave gaps rather than interpreting gaps as absent habitats or activity.

## Separate position from height

 A [coordinate reference system](glossary.html#term-coordinate-reference-system) describes how coordinates relate to Earth. Record the [datum](glossary.html#term-datum), coordinate order, units and projection. Geographic coordinates usually require longitude and latitude; a projected layer uses linear units. Confirm the actual CRS from [metadata](glossary.html#term-metadata) before transforming a layer. Assigning a CRS label does not transform coordinates.
 [GNSS](glossary.html#term-gnss) commonly reports ellipsoidal height. An [orthometric height](glossary.html#term-orthometric-height) uses a gravity-related reference, often a [geoid](glossary.html#term-geoid) model. The familiar relationship between ellipsoidal height, orthometric height and geoid undulation depends on compatible conventions. Do not use a global geoid correction as a substitute for a documented local vertical transformation.

## Keep depth references explicit

 A [chart datum](glossary.html#term-chart-datum) provides a reference for charted depths. [Mean sea level](glossary.html#term-mean-sea-level), a [tidal datum](glossary.html#term-tidal-datum) and the satellite reference [ellipsoid](glossary.html#term-ellipsoid) are not interchangeable. A bathymetric grid may combine sources with different vertical references or incompletely known origins. Check product documentation and retain unresolved differences in the uncertainty statement.
 For a Mahé coastal assessment, list each elevation source, reference surface, tidal observation period and transformation. State whether depths increase downward and elevations increase upward. Never subtract two rasters solely because they appear aligned on screen.

## Apply a reproducible workflow

 - State the intended use and decision scale.
 - Record source version, horizontal CRS and vertical reference.
 - Check units, axis order, land masks and [nodata](glossary.html#term-nodata) conventions.
 - Transform using a documented operation and retain the originals.
 - Inspect known positions and quantify remaining misalignment.
 - Report what the evidence can support and what requires a local survey.

 Practice
 Compare a GEBCO extract with a terrestrial elevation product around Mahé. Write a short note identifying which cells represent seabed information, which represent land elevations and why the combined surface cannot establish safe navigable depth.

## References

 - [IHO standards and specifications](https://iho.int/en/standards-and-specifications)
 - [EPSG Geodetic Parameter Dataset](https://epsg.org/)
