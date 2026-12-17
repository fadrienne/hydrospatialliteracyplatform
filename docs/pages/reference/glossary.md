---
# Source for glossary.html. Edit this file, then rebuild the page (see docs/README.md).
output: glossary.html
section: reference
title: "Hydrospatial Glossary"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: unless-hash
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/glossary.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
script: _scripts/glossary.js
records:
  # Each "###" entry inside the {.records} block is one glossary term (entries stay in A-Z order).
  template: term
  cluster_colours: {1: "#0a2a52", 2: "#1a3a6e", 3: "#1a5a90", 4: "#1e6aaa", 5: "#1565a8"}
converted_from: glossary.html (commit 9b51461, 17/12/2026)
---

::: hero
# Hydrospatial Glossary

80 terms with definitions and Seychelles use notes, tagged by knowledge cluster (KC1-KC4) and practical cluster (PC).
:::

::: controls
[`<svg class="search-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5.5" cy="5.5" r="4"/><line x1="9" y1="9" x2="13" y2="13"/></svg>`{=html} `<input id="search" type="search" placeholder="Search terms…" aria-label="Search glossary">`{=html}]{.search-wrap tag="div"}

[`<button class="filter-btn active" data-cluster="all">All</button>`{=html} `<button class="filter-btn" data-cluster="1">KC1</button>`{=html} `<button class="filter-btn" data-cluster="2">KC2</button>`{=html} `<button class="filter-btn" data-cluster="3">KC3</button>`{=html} `<button class="filter-btn" data-cluster="4">KC4</button>`{=html} `<button class="filter-btn" data-cluster="5">PC</button>`{=html}]{.filters tag="div" role="group" aria-label="Filter by cluster"}

[80 terms]{#count .count tag="span"}
:::

::: glossary
[No terms match your search.]{#empty .empty tag="div"}

::: {.records template="term"}

### Acoustic backscatter {#term-acoustic-backscatter}

- Cluster: 2
- Definition: Sound reflected from the seabed or water column, influenced by material and measurement geometry.
- Use or Purpose: Use calibrated backscatter to investigate seabed variation near the Seychelles Bank.

### Acoustic sounding {#term-acoustic-sounding}

- Cluster: 2
- Definition: Depth estimation from the travel time of a transmitted acoustic pulse.
- Use or Purpose: Record sound speed and vessel offsets during a Mahé harbour survey.

### AIS {#term-ais}

- Cluster: 3
- Definition: Automatic Identification System broadcasts vessel identity, position and motion.
- Use or Purpose: Treat missing AIS around Seychelles as missing observation, not absence of fishing.

### Altimetry {#term-altimetry}

- Cluster: 2
- Definition: Measurement of surface height, commonly from satellite radar travel time.
- Use or Purpose: Use sea-level anomaly products to examine Western Indian Ocean circulation.

### Bathymetry {#term-bathymetry}

- Cluster: 2
- Definition: Measurement and representation of underwater terrain and depths.
- Use or Purpose: Check GEBCO source quality before using depths around the Amirantes.

### Benthic habitat {#term-benthic-habitat}

- Cluster: 2
- Definition: An environment on or within the seabed that supports a characteristic community.
- Use or Purpose: Validate mapped seagrass near Praslin with field observations.

### Blue carbon {#term-blue-carbon}

- Cluster: 5
- Definition: Carbon stored in coastal and marine ecosystems, particularly mangroves and seagrasses.
- Use or Purpose: Distinguish mapped mangrove extent from measured carbon stock in Seychelles.

### Blue economy {#term-blue-economy}

- Cluster: 5
- Definition: Ocean-based activity managed for economic, social and environmental outcomes.
- Use or Purpose: Document trade-offs when comparing Seychelles tourism, conservation and fishing options.

### Bounding box {#term-bounding-box}

- Cluster: 1
- Definition: A rectangular geographic envelope used to select spatial features or grid cells.
- Use or Purpose: Check that a Seychelles subset captures remote outer islands.

### Chart datum {#term-chart-datum}

- Cluster: 1
- Definition: A reference surface to which charted depths and tidal heights relate.
- Use or Purpose: Do not combine chart depths and satellite heights without a datum transformation.

### Chlorophyll-a {#term-chlorophyll-a}

- Cluster: 3
- Definition: A photosynthetic pigment used as an indicator of phytoplankton abundance.
- Use or Purpose: Flag coastal optical contamination when assessing chlorophyll near Mahé.

### Coastal erosion {#term-coastal-erosion}

- Cluster: 5
- Definition: Landward shoreline change caused by sediment loss and shoreline processes.
- Use or Purpose: Use comparable tidal stages when tracking shoreline position on La Digue.

### Coordinate reference system {#term-coordinate-reference-system}

- Cluster: 1
- Definition: A system that relates coordinates to Earth through a datum and coordinate framework.
- Use or Purpose: Record CRS and axis order for every Seychelles planning layer.

### CTD {#term-ctd}

- Cluster: 2
- Definition: An instrument package measuring conductivity, temperature and pressure to derive salinity and depth.
- Use or Purpose: Collect CTD profiles to support acoustic sound-speed corrections around the Seychelles Bank.

### Data custodian {#term-data-custodian}

- Cluster: 4
- Definition: The organisation responsible for maintaining and administering a dataset.
- Use or Purpose: Name the Seychelles institution that maintains each nationally held layer.

### Data governance {#term-data-governance}

- Cluster: 4
- Definition: Rules and responsibilities governing data collection, access, quality and use.
- Use or Purpose: Assign access authority before sharing sensitive Seychelles vessel tracks.

### Data licence {#term-data-licence}

- Cluster: 4
- Definition: Legal conditions specifying permitted use, attribution and redistribution.
- Use or Purpose: Check source licences before distributing a Seychelles training data bundle.

### Data lineage {#term-data-lineage}

- Cluster: 4
- Definition: The documented history of sources, transformations and processing steps.
- Use or Purpose: Record how a Western Indian Ocean raster was resampled and clipped.

### Data sovereignty {#term-data-sovereignty}

- Cluster: 4
- Definition: Authority to govern data according to applicable national laws and institutional decisions.
- Use or Purpose: Retain national decision authority over Seychelles marine data access and stewardship.

### Data stewardship {#term-data-stewardship}

- Cluster: 4
- Definition: Ongoing care of data quality, documentation, access and preservation.
- Use or Purpose: Budget for updating Seychelles marine metadata after project funding ends.

### Datum {#term-datum}

- Cluster: 1
- Definition: A reference framework defining the origin, scale and orientation of measurements.
- Use or Purpose: Identify both horizontal and vertical datums in a Seychelles survey specification.

### Depth uncertainty {#term-depth-uncertainty}

- Cluster: 2
- Definition: Uncertainty associated with an estimated depth, including measurement and correction errors.
- Use or Purpose: Carry depth uncertainty into habitat-depth comparisons near Aldabra.

### Digital elevation model {#term-digital-elevation-model}

- Cluster: 2
- Definition: A gridded representation of surface elevation relative to a stated reference.
- Use or Purpose: Do not treat terrestrial DEM cells as measured seabed depths.

### Dissolved oxygen {#term-dissolved-oxygen}

- Cluster: 2
- Definition: Oxygen concentration in water, measured or estimated with stated units and methods.
- Use or Purpose: Compare oxygen profiles at equivalent depths in Western Indian Ocean water masses.

### Earth observation {#term-earth-observation}

- Cluster: 3
- Definition: Measurements of Earth made using satellite, airborne or ground-based sensors.
- Use or Purpose: Combine satellite mapping with local Seychelles observations rather than replacing them.

### Ecosystem service {#term-ecosystem-service}

- Cluster: 5
- Definition: A contribution of ecosystems to human wellbeing and economic or cultural activity.
- Use or Purpose: Identify who benefits from mangrove protection on Mahé.

### EEZ {#term-eez}

- Cluster: 5
- Definition: Exclusive economic zone: a maritime zone extending up to 200 nautical miles from the baselines, in which the coastal state has rights and duties under international law.
- Use or Purpose: Use official Seychelles instruments for legal decisions, not a global EEZ sketch.

### Ellipsoid {#term-ellipsoid}

- Cluster: 1
- Definition: A mathematical surface approximating Earth's shape for positioning.
- Use or Purpose: Recognise that GNSS ellipsoidal height differs from tidal chart height.

### EPSG code {#term-epsg-code}

- Cluster: 1
- Definition: An identifier for a coordinate reference system or related geodetic object.
- Use or Purpose: Verify a layer's actual CRS before assigning an EPSG identifier.

### FAIR principles {#term-fair-principles}

- Cluster: 3
- Definition: Guidance to make data findable, accessible, interoperable and reusable.
- Use or Purpose: Publish searchable Seychelles metadata even when access to sensitive data is controlled.

### Feature service {#term-feature-service}

- Cluster: 3
- Definition: A web service exposing vector feature geometries and attributes.
- Use or Purpose: Check allowed export sizes before requesting an entire Seychelles habitat layer.

### Geodetic control {#term-geodetic-control}

- Cluster: 1
- Definition: Surveyed reference positions used to constrain spatial measurements.
- Use or Purpose: Tie local coastal surveys to documented control points in Seychelles.

### Geographic information system {#term-geographic-information-system}

- Cluster: 4
- Definition: Tools and methods for managing, analysing and presenting spatial information.
- Use or Purpose: Maintain source identifiers when combining Seychelles marine planning layers.

### Geoid {#term-geoid}

- Cluster: 1
- Definition: An equipotential reference surface approximating global mean sea level in a gravitational sense.
- Use or Purpose: Use a suitable geoid model when converting GNSS heights for Seychelles coastal work.

### GeoJSON {#term-geojson}

- Cluster: 3
- Definition: A JSON-based format for geographic features, normally using longitude and latitude.
- Use or Purpose: Check coordinate order before displaying Seychelles survey points.

### Geostrophic current {#term-geostrophic-current}

- Cluster: 5
- Definition: Flow estimated from a balance between pressure-gradient and Coriolis forces.
- Use or Purpose: Do not assume altimetry-derived flow resolves Seychelles nearshore tidal currents.

### GeoTIFF {#term-geotiff}

- Cluster: 3
- Definition: A TIFF raster with geographic referencing information.
- Use or Purpose: Preserve nodata values and CRS when exporting Seychelles coastal rasters.

### GNSS {#term-gnss}

- Cluster: 1
- Definition: Global Navigation Satellite Systems used to estimate position, velocity and time.
- Use or Purpose: Record correction method and positioning uncertainty during a Seychelles survey.

### Ground truth {#term-ground-truth}

- Cluster: 3
- Definition: Independent field observations used to assess a mapped or modelled representation.
- Use or Purpose: Use held-out Seychelles reef observations to assess habitat classification accuracy.

### Hydrography {#term-hydrography}

- Cluster: 2
- Definition: Measurement and description of water bodies and related physical features for marine uses.
- Use or Purpose: Define the intended use before selecting a Seychelles survey standard.

### Hydrospatial {#term-hydrospatial}

- Cluster: 1
- Definition: A marine geospatial perspective connecting water-related data, infrastructure and decisions.
- Use or Purpose: Link Seychelles survey data to institutional responsibilities and policy needs.

### Interoperability {#term-interoperability}

- Cluster: 4
- Definition: The ability of systems and organisations to exchange and use information consistently.
- Use or Purpose: Agree field names, units and CRS before merging Seychelles agency layers.

### Isobath {#term-isobath}

- Cluster: 2
- Definition: A line joining locations of equal water depth relative to a reference surface.
- Use or Purpose: State chart datum when presenting depth contours around the Seychelles Bank.

### LiDAR {#term-lidar}

- Cluster: 2
- Definition: Ranging using laser pulses; bathymetric systems use water-penetrating wavelengths where conditions allow.
- Use or Purpose: Assess water clarity before planning airborne bathymetry in Seychelles lagoons.

### Marine protected area {#term-marine-protected-area}

- Cluster: 5
- Definition: A geographically defined marine area managed for stated conservation objectives.
- Use or Purpose: Confirm Seychelles gazetted boundaries and allowable activities before interpreting a global map.

### Marine spatial planning {#term-marine-spatial-planning}

- Cluster: 5
- Definition: A public process allocating marine activities to achieve ecological, economic and social objectives.
- Use or Purpose: Use current Seychelles MSP instruments alongside stakeholder evidence.

### Mean sea level {#term-mean-sea-level}

- Cluster: 1
- Definition: An average sea-surface height over a stated period and measurement convention.
- Use or Purpose: State the averaging period when interpreting Point La Rue records.

### Metadata {#term-metadata}

- Cluster: 4
- Definition: Structured information describing a dataset's content, provenance, quality and access.
- Use or Purpose: Include custodian, extent, date, CRS and licence for a Seychelles catalogue entry.

### MSDI {#term-msdi}

- Cluster: 4
- Definition: Marine Spatial Data Infrastructure: governance, standards, people and services enabling marine data use.
- Use or Purpose: Treat a Seychelles portal as one component, not the entirety of MSDI.

### Multibeam echosounder {#term-multibeam-echosounder}

- Cluster: 2
- Definition: A sonar system that measures multiple acoustic depth observations across a swath.
- Use or Purpose: Plan overlap and uncertainty checks across Seychelles Bank survey lines.

### NetCDF {#term-netcdf}

- Cluster: 3
- Definition: A self-describing array-data format widely used for ocean and atmosphere products.
- Use or Purpose: Read units, dimensions and scale factors before analysing Western Indian Ocean grids.

### Nodata {#term-nodata}

- Cluster: 3
- Definition: A flag representing absent or invalid values rather than an observed zero.
- Use or Purpose: Mask missing Seychelles coastal pixels before calculating averages.

### Ocean colour {#term-ocean-colour}

- Cluster: 3
- Definition: Spectral water-leaving radiance used to infer water constituents.
- Use or Purpose: Screen cloud, glint and shallow-bottom effects around Seychelles reefs.

### OGC standards {#term-ogc-standards}

- Cluster: 4
- Definition: Open Geospatial Consortium specifications supporting geospatial data exchange and services.
- Use or Purpose: Use agreed service specifications to connect Seychelles agency catalogues.

### Orthometric height {#term-orthometric-height}

- Cluster: 1
- Definition: Height above a gravity-related reference such as a geoid.
- Use or Purpose: Do not label GNSS ellipsoidal heights as orthometric heights without conversion.

### Positional accuracy {#term-positional-accuracy}

- Cluster: 1
- Definition: Closeness of a measured or mapped location to a reference position.
- Use or Purpose: Assess alignment before overlaying Seychelles habitat and zoning boundaries.

### Quality flag {#term-quality-flag}

- Cluster: 3
- Definition: A code indicating data status, checks or suitability for particular analyses.
- Use or Purpose: Filter Argo profiles using variable-specific flags before regional summaries.

### Raster {#term-raster}

- Cluster: 3
- Definition: A spatial array of cells representing measurements or categories.
- Use or Purpose: Avoid interpreting a coarse ocean cell as a single Seychelles reef observation.

### Remote sensing {#term-remote-sensing}

- Cluster: 3
- Definition: Acquisition of information about objects or environments without direct contact.
- Use or Purpose: Validate satellite-derived Seychelles habitat classes with independent observations.

### Reprojection {#term-reprojection}

- Cluster: 1
- Definition: Transformation of spatial coordinates between coordinate reference systems.
- Use or Purpose: Choose resampling that matches continuous depths or categorical habitats.

### Resolution {#term-resolution}

- Cluster: 3
- Definition: Spatial, temporal, spectral or radiometric detail represented by a dataset.
- Use or Purpose: A 10-m pixel size does not guarantee 10-m positional accuracy.

### Salinity {#term-salinity}

- Cluster: 2
- Definition: A measure of dissolved salts, reported using a stated scale or convention.
- Use or Purpose: Do not interchange practical and absolute salinity without the required conversion.

### Satellite-derived bathymetry {#term-satellite-derived-bathymetry}

- Cluster: 2
- Definition: Depth inferred from satellite observations and a calibrated model.
- Use or Purpose: Limit Seychelles shallow-water estimates to validated conditions and depth ranges.

### Sea-level anomaly {#term-sea-level-anomaly}

- Cluster: 2
- Definition: Sea-surface height relative to a defined mean reference period.
- Use or Purpose: Check the reference before comparing Western Indian Ocean altimetry products.

### Sea-surface temperature {#term-sea-surface-temperature}

- Cluster: 3
- Definition: Temperature of the upper ocean as defined by a sensor or analysis product.
- Use or Purpose: Distinguish skin and foundation SST when comparing Seychelles bleaching indicators.

### Seagrass {#term-seagrass}

- Cluster: 5
- Definition: Marine flowering plants forming submerged habitats in suitable coastal conditions.
- Use or Purpose: Separate seagrass presence records from verified habitat extent in Seychelles.

### Sediment transport {#term-sediment-transport}

- Cluster: 5
- Definition: Movement of sediment by waves, currents and other processes.
- Use or Purpose: Consider seasonal monsoon effects when interpreting Seychelles coastal change.

### Shapefile {#term-shapefile}

- Cluster: 3
- Definition: A vector-data format consisting of several companion files with format constraints.
- Use or Purpose: Distribute all required files and document encoding for Seychelles planning partners.

### Side-scan sonar {#term-side-scan-sonar}

- Cluster: 2
- Definition: An acoustic imaging system that maps seabed reflectivity rather than directly measuring depth.
- Use or Purpose: Pair imagery with reliable bathymetry for Seychelles seabed interpretation.

### Sound-speed profile {#term-sound-speed-profile}

- Cluster: 2
- Definition: Variation of acoustic propagation speed with depth, estimated from water properties or measured directly.
- Use or Purpose: Update profiles when water masses change during a Seychelles multibeam survey.

### Spatial uncertainty {#term-spatial-uncertainty}

- Cluster: 4
- Definition: Imprecision in location, attributes, boundaries or spatial inference.
- Use or Purpose: Show uncertainty alongside mapped Seychelles conservation priorities.

### STAC {#term-stac}

- Cluster: 3
- Definition: SpatioTemporal Asset Catalog: a specification for indexing geospatial assets and their metadata.
- Use or Purpose: Check acquisition dates and asset licences in Seychelles satellite searches.

### Stakeholder mapping {#term-stakeholder-mapping}

- Cluster: 5
- Definition: Identification of affected groups, interests, influence and participation needs.
- Use or Purpose: Include artisanal fishers and outer-island interests in Seychelles MSP evidence gathering.

### Tidal datum {#term-tidal-datum}

- Cluster: 1
- Definition: A reference height based on a defined phase or statistic of the tide over a stated period.
- Use or Purpose: Document tidal reference and observation epoch for Seychelles coastal elevations.

### Total propagated uncertainty {#term-total-propagated-uncertainty}

- Cluster: 2
- Definition: Combined uncertainty of a result after propagating relevant component errors.
- Use or Purpose: Include positioning, motion, timing and sound-speed contributions in survey uncertainty.

### Vector {#term-vector}

- Cluster: 3
- Definition: Spatial representation using points, lines or polygons with attributes.
- Use or Purpose: Validate polygon topology before calculating Seychelles protection-area overlap.

### Vertical datum {#term-vertical-datum}

- Cluster: 1
- Definition: A reference surface for heights or depths.
- Use or Purpose: Never merge Seychelles chart depths and terrestrial heights without documenting their relationship.

### Water column {#term-water-column}

- Cluster: 2
- Definition: The body of water between the surface and seabed.
- Use or Purpose: Match sample depth and date before comparing Western Indian Ocean water properties.

### WFS {#term-wfs}

- Cluster: 4
- Definition: Web Feature Service: a standard for requesting vector features and their attributes.
- Use or Purpose: Check service limits and licence before exporting Seychelles habitat features.

### WMS {#term-wms}

- Cluster: 4
- Definition: Web Map Service: a standard for requesting rendered georeferenced map images.
- Use or Purpose: Do not treat a WMS image as the underlying Seychelles vector dataset.

:::
:::
