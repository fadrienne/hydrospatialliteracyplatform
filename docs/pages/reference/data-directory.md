---
# Source for data-directory.html. Edit this file, then rebuild the page (see docs/README.md).
output: data-directory.html
section: reference
title: "Seychelles Hydrospatial Data Directory"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: unless-hash
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/data-directory.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
script: _scripts/data-directory.js
records:
  # Each "###" entry inside the {.records} block is one dataset card.
  # Access (free | login | restricted) and Format lines become badges, in the order written.
  template: dataset
  cluster_labels: {1: KC1, 2: KC2, 3: KC3, 4: KC4, 5: PC}
converted_from: data-directory.html (commit 9b51461, 17/12/2026)
---

::: hero
# Seychelles Hydrospatial Data Directory

50 entries covering bathymetry, oceanography, earth observation, biodiversity, boundaries and planning datasets relevant to Seychelles, including 10 Seychelles and Western Indian Ocean sources.
:::

::: controls
[`<svg class="search-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5.5" cy="5.5" r="4"/><line x1="9" y1="9" x2="13" y2="13"/></svg>`{=html} `<input id="search" type="search" placeholder="Search datasets…" aria-label="Search directory">`{=html}]{.search-wrap tag="div"}

[`<button class="filter-btn active" data-cluster="all">All</button>`{=html} `<button class="filter-btn" data-cluster="1">KC1</button>`{=html} `<button class="filter-btn" data-cluster="2">KC2</button>`{=html} `<button class="filter-btn" data-cluster="3">KC3</button>`{=html} `<button class="filter-btn" data-cluster="4">KC4</button>`{=html} `<button class="filter-btn" data-cluster="5">PC</button>`{=html}]{.filters tag="div" role="group" aria-label="Filter by cluster"}

[50 datasets]{#count .count tag="span"}
:::

[Global and regional entries verified 2026-11-04. Seychelles and WIO entries added 31/12/2026: source pages checked, no data downloaded. Verification records whether source metadata was accessible; it does not confirm data download or scientific validation. Access conditions and licences may change.]{.note tag="div"}

::: {#directory .directory}
[No datasets match your search.]{#empty .empty tag="div"}

[Seychelles and Western Indian Ocean]{.section-head tag="h2"}

::: {.records template="dataset"}

### UKHO hydrographic survey of the Inner Islands (handed over 2025) {#ds-ukho-syc-survey-2024}

- Cluster: 2
- Provider: UK Hydrographic Office / Government of Seychelles
- Use: High-resolution survey of 650 km² around Mahé, Praslin, La Digue and inter-island routes, plus satellite imaging of the EEZ, handed to the Government of Seychelles in March 2025. No public portal found; holder and access route not yet confirmed.
- Access (restricted): Not public, holder to confirm
- Link: [blueeconomyseychelles.org](https://blueeconomyseychelles.org/2025/03/26/uk-hands-over-vital-hydrographic-data-to-seychelles/)

### IOTC geo-referenced catch and effort, all fisheries, 1952-2024 {#ds-iotc-catch-effort}

- Cluster: 3
- Provider: Indian Ocean Tuna Commission (IOTC) Secretariat, Victoria
- Use: Bigeye, skipjack and yellowfin catch and effort reported to IOTC, on 1° grids for surface fisheries and 5° for longline. Released 10/10/2025. Not all fisheries report and some records are samples. Dataset page checked; zip not downloaded.
- Access (free): Public domain, acknowledge source
- Format: CSV (zip)
- Link: [iotc.org](https://iotc.org/node/20617)

### Seychelles maritime zone deposits with the UN (baselines, EEZ, Joint Zone) {#ds-syc-maritime-zones}

- Cluster: 4
- Provider: UN DOALOS / Government of Seychelles
- Use: Official coordinate lists deposited with the UN: EEZ and continental shelf outer limits (M.Z.N. 44 and 68), archipelagic baselines (M.Z.N. 70) and the Seychelles-Mauritius Joint Zone (M.Z.N. 91). Index page checked; coordinate files not opened.
- Access (free): Public UN record
- Format: PDF / HTML
- Link: [un.org](https://www.un.org/Depts/los/LEGISLATIONANDTREATIES/STATEFILES/SYC.htm)

### Mascarene Plateau joint continental shelf submission (Mauritius and Seychelles) {#ds-clcs-mascarene}

- Cluster: 4
- Provider: UN CLCS / Governments of Mauritius and Seychelles
- Use: Joint submission on the shelf beyond 200 nm, lodged 01/12/2008. CLCS recommendations adopted 30/03/2011. Executive summary, maps and recommendations are public. The legal basis of the Joint Management Area. Submission page checked.
- Access (free): Public UN record
- Format: PDF
- Link: [un.org](https://www.un.org/depts/los/clcs_new/submissions_files/submission_musc.htm)

### Seychelles Northern Plateau continental shelf submission {#ds-clcs-northern-plateau}

- Cluster: 4
- Provider: UN CLCS / Government of Seychelles
- Use: Seychelles' own submission on the shelf beyond 200 nm north of the Mascarene Plateau, lodged 07/05/2009. Summary of CLCS recommendations, approved 27/08/2018, opened. Outer-limit coordinates in it not tested.
- Access (free): Public UN record
- Format: PDF
- Link: [un.org](https://www.un.org/Depts/los/clcs_new/submissions_files/syc39_09/2018_08_27_COM_SUMREC_SYC.pdf)

### Nairobi Convention Clearinghouse map catalogue {#ds-nairobi-chm-maps}

- Cluster: 4
- Provider: Nairobi Convention Secretariat (UNEP)
- Use: Regional catalogue of about 30 map layers. Most re-host global products already in this directory; WIO layers include locally managed marine areas, seagrass and undersea cables. Listing checked. Formats and download routes vary by entry.
- Access (free): Open catalogue, terms vary
- Link: [nairobiconvention.org](https://nairobiconvention.org/clearinghouse?filter=maps)

### Seychelles Marine Spatial Plan (2025) {#ds-smsp-plan}

- Cluster: 5
- Provider: Government of Seychelles / Seychelles MSP Initiative
- Use: The national plan signed into law on 31/03/2025, with 26 full-page zoning maps and 19 tables. Plan page checked. PDF only; no zone shapefiles or coordinates listed. Reuse terms not stated on the plan page.
- Access (free): Public PDF
- Format: PDF
- Link: [seymsp.com](https://seymsp.com/outputs/marine-spatial-plan/)

### Seychelles Marine Spatial Plan Atlas map series {#ds-smsp-atlas}

- Cluster: 5
- Provider: Government of Seychelles (MACCE) / Seychelles MSP Initiative
- Use: About 50 maps behind the plan: WIO context, maritime boundaries, bathymetry, artisanal fishing effort, archipelagos, biodiversity and zoning. Maps current to March 2020, files dated May 2025. PDF only; reuse needs written permission. Atlas page checked.
- Access (restricted): Written permission to reuse
- Format: PDF
- Link: [seymsp.com](https://seymsp.com/outputs/atlas/)

### WIO Symphony cumulative impact tool {#ds-wio-symphony}

- Cluster: 5
- Provider: Nairobi Convention / Swedish Agency for Marine and Water Management
- Use: Planning tool for the ten Nairobi Convention states, Seychelles included, combining over 80 ecology and human-activity maps into cumulative impact. Web tool needs a login; layer list and code on GitHub. Licence and formats not yet confirmed.
- Access (login): Login for web tool
- Link: [havochvatten.se](https://www.havochvatten.se/en/eu-and-international/international-cooperation/swam-ocean---improving-lives-through-sustainable-use-of-the-ocean/wio-symphony---a-tool-for-ecosystem-based-marine-spatial-planning.html)

### Status and Trend of Seychelles Coral Reefs: 2026 {#ds-syc-coral-status-2026}

- Cluster: 5
- Provider: SeyCCAT / GCRMN Western Indian Ocean node
- Use: Harmonised national coral reef evidence base, 1994-2025: 3,778 observations at 285 sites from 11 providers across five island groups. Report public since May 2026. Underlying data not released; access route not yet confirmed.
- Access (restricted): Data not released
- Format: PDF report
- Link: [gcrmn.net](https://gcrmn.net/2026/06/01/seychelles-coral-reefs-2026/)

:::

[Global and regional datasets]{.section-head tag="h2"}

::: {.records template="dataset"}

### GEBCO_2026 global bathymetric grid {#ds-gebco-2026}

- Cluster: 2
- Provider: GEBCO / IHO / IOC-UNESCO / Seabed 2030
- Use: Global 15-arc-second coverage includes Seychelles. HTTP 200 product metadata verified. Provider documents global files, OPeNDAP and regional extraction; no data file tested.
- Access (free): Free use, attribution
- Format: NetCDF / GeoTIFF
- Link: [gebco.net](https://www.gebco.net/data-products-gridded-bathymetry-data/gebco2026-grid)

### ETOPO 2022 global relief model {#ds-etopo-2022}

- Cluster: 2
- Provider: NOAA NCEI
- Use: Global topography and bathymetry covers WIO. Product page verified; direct download not verified.
- Access (free): Public NOAA
- Format: GeoTIFF / NetCDF
- Link: [ncei.noaa.gov](https://www.ncei.noaa.gov/products/etopo-global-relief-model)

### Copernicus Global Ocean Physics Reanalysis {#ds-copernicus-physics}

- Cluster: 2
- Provider: Copernicus Marine / Mercator Ocean International
- Use: Global temperature, salinity, currents and sea level include WIO. Free sign-in required for downloads and subsetting.
- Access (login): Login required
- Format: NetCDF
- Link: [marine.copernicus.eu](https://data.marine.copernicus.eu/product/GLOBAL_MULTIYEAR_PHY_001_030/description)

### Copernicus Global Ocean Biogeochemistry Hindcast

- Cluster: 2
- Provider: Copernicus Marine / Mercator Ocean International
- Use: Global nutrients, oxygen and chlorophyll include WIO. Free sign-in documented for download. Distinct biogeochemical model product.
- Access (login): Login required
- Format: NetCDF
- Link: [marine.copernicus.eu](https://data.marine.copernicus.eu/product/GLOBAL_MULTIYEAR_BGC_001_029/description)

### Copernicus Global Ocean Waves Reanalysis WAVERYS

- Cluster: 2
- Provider: Copernicus Marine / Mercator Ocean / Meteo-France
- Use: Global significant wave height, period and direction cover WIO. Free sign-in documented for downloads.
- Access (login): Login required
- Format: NetCDF
- Link: [marine.copernicus.eu](https://data.marine.copernicus.eu/product/GLOBAL_MULTIYEAR_WAV_001_032/description)

### Copernicus DUACS gridded sea surface heights

- Cluster: 2
- Provider: Copernicus Marine / DUACS
- Use: Global satellite altimetry, sea-level anomaly and geostrophic currents include WIO. Free sign-in documented for downloads.
- Access (login): Login required
- Format: NetCDF
- Link: [marine.copernicus.eu](https://data.marine.copernicus.eu/product/SEALEVEL_GLO_PHY_L4_MY_008_047/description)

### Argo GDAC float profile observations {#ds-argo}

- Cluster: 2
- Provider: International Argo programme / Ifremer GDAC
- Use: Anonymous partial NetCDF download confirmed. Use index and QC flags to select regional profiles. CC BY 4.0.
- Access (free): CC BY 4.0
- Format: NetCDF
- Link: [data-argo.ifremer.fr](https://data-argo.ifremer.fr/)

### World Ocean Atlas 2023 climatological fields {#ds-woa-2023}

- Cluster: 2
- Provider: NOAA NCEI
- Use: Anonymous partial NetCDF download verified for annual 1-degree temperature file. Global climatology, not individual measurements.
- Access (free): Public NOAA
- Format: NetCDF / ASCII
- Link: [ncei.noaa.gov](https://www.ncei.noaa.gov/access/world-ocean-atlas-2023/)

### World Ocean Database 2023 profile archive {#ds-wod-2023}

- Cluster: 2
- Provider: NOAA NCEI
- Use: Global historical in-situ profiles relevant to WIO. WODselect extraction not exercised. Distinct observational archive underlying WOA climatology.
- Access (free): Public NOAA
- Format: WOD ASCII / NetCDF
- Link: [ncei.noaa.gov](https://www.ncei.noaa.gov/products/world-ocean-database)

### NASA OSCAR final surface currents v2.0

- Cluster: 2
- Provider: NASA / PO.DAAC
- Use: Global 0.25-degree near-surface current analysis covers WIO. Earthdata account is the standard archive route. Distinct diagnostic product.
- Access (login): Earthdata login
- Format: NetCDF
- Link: [podaac.jpl.nasa.gov](https://podaac.jpl.nasa.gov/dataset/OSCAR_L4_OC_FINAL_V2.0)

### JPL SMAP Level-3 CAP sea-surface salinity v5

- Cluster: 2
- Provider: NASA JPL / PO.DAAC
- Use: Global salinity observations support WIO water-mass studies, with coastal contamination and resolution caveats. Earthdata account is the standard archive route.
- Access (login): Earthdata login
- Format: NetCDF
- Link: [podaac.jpl.nasa.gov](https://podaac.jpl.nasa.gov/dataset/SMAP_JPL_L3_SSS_CAP_8DAY-RUNNINGMEAN_V5)

### ERA5 hourly atmospheric and wave reanalysis

- Cluster: 2
- Provider: ECMWF / Copernicus Climate Change Service
- Use: Global hourly winds, pressure and waves include WIO. CDS retrieval requires free account, API credentials and licence acceptance.
- Access (login): CDS account
- Format: GRIB / NetCDF
- Link: [cds.climate.copernicus.eu](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels?tab=overview)

### Surface Ocean CO2 Atlas SOCAT v2026

- Cluster: 2
- Provider: SOCAT community / NOAA NCEI / GEOMAR / VLIZ
- Use: Global and Indian Ocean synthesis; gridded files available. Use regional/subset services; global synthesis ZIP is approximately 1.4 GB. Cite release DOI.
- Access (free): Data use statement
- Format: CSV / NetCDF
- Link: [socat.info](https://socat.info/index.php/version-2026/)

### GLODAPv3 merged ocean biogeochemistry

- Cluster: 2
- Provider: GLODAP community / NOAA NCEI / GEOMAR / ICOS OTC
- Use: Anonymous partial Indian Ocean CSV download verified. Header includes position, pressure, temperature, salinity, oxygen, nitrate and QC fields.
- Access (free): Data use statement
- Format: CSV / MATLAB
- Link: [glodap.info](https://glodap.info/index.php/merged-and-adjusted-data-product-v3/)

### NOAA Global Drifter Program QC trajectories v2.01

- Cluster: 2
- Provider: NOAA AOML / Global Drifter Program / NCEI
- Use: ERDDAP metadata/schema endpoint verified without login; global coverage includes WIO. No data query tested. CC BY 4.0.
- Access (free): CC BY 4.0
- Format: NetCDF / JSON
- Link: [erddap.aoml.noaa.gov](https://erddap.aoml.noaa.gov/gdp/erddap/info/drifter_hourly_qc/index.json)

### NASA Aqua MODIS chlorophyll v2022.0 {#ds-modis-chlorophyll}

- Cluster: 3
- Provider: NASA OB.DAAC / Ocean Biology Processing Group
- Use: Global ocean colour covers WIO. CMR collection and one granule's metadata verified. Free Earthdata account required for download.
- Access (login): Earthdata login
- Format: NetCDF
- Link: [oceancolor.gsfc.nasa.gov](https://oceancolor.gsfc.nasa.gov/)

### ESA WorldCover 2021 v200 land-cover classification {#ds-worldcover}

- Cluster: 3
- Provider: ESA WorldCover consortium / VITO
- Use: 10 m classes support coastal context. Anonymous Seychelles-area tile probe verified from public AWS. Do not infer change directly between 2020/2021 versions.
- Access (free): CC BY 4.0
- Format: Cloud-Optimized GeoTIFF
- Link: [esa-worldcover.org](https://esa-worldcover.org/en/data-access)

### JRC Global Surface Water occurrence v1.5

- Cluster: 3
- Provider: European Commission JRC / Google
- Use: Global inland/coastal water context 1984-2024 includes Seychelles. Not a bathymetry or open-ocean mask product. Tile download not tested.
- Access (free): Copernicus free use
- Format: GeoTIFF
- Link: [global-surface-water.appspot.com](https://global-surface-water.appspot.com/download)

### Sentinel-2 MSI multispectral imagery {#ds-sentinel-2}

- Cluster: 3
- Provider: ESA / European Union Copernicus Data Space Ecosystem
- Use: Relevant to Seychelles shallow-water mapping. Scene availability not verified; standard CDSE downloads require free sign-in.
- Access (login): CDSE login
- Format: SAFE / JPEG2000
- Link: [dataspace.copernicus.eu](https://dataspace.copernicus.eu/data-collections/copernicus-sentinel-missions/sentinel-2)

### Landsat Collection 2 imagery and science products

- Cluster: 3
- Provider: USGS / NASA
- Use: Global land/coastal imagery applies to Seychelles. Collection overview verified; EarthExplorer typically requires free login. No scene tested.
- Access (login): EarthExplorer login
- Format: GeoTIFF
- Link: [usgs.gov](https://www.usgs.gov/landsat-missions/landsat-collection-2)

### NOAA OISST v2.1 daily global sea-surface temperature {#ds-oisst}

- Cluster: 3
- Provider: NOAA NCEI
- Use: Global 0.25-degree data cover WIO. Anonymous partial NetCDF download verified. Coarse for island-scale coastal analysis.
- Access (free): Public NOAA
- Format: NetCDF-4
- Link: [ncei.noaa.gov](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)

### NASA GHRSST MUR global foundation SST v4.1 {#ds-mur-sst}

- Cluster: 3
- Provider: NASA JPL / PO.DAAC
- Use: Global high-resolution analysed SST includes WIO. Product metadata verified; Earthdata registration is the standard access route.
- Access (login): Earthdata login
- Format: NetCDF
- Link: [podaac.jpl.nasa.gov](https://podaac.jpl.nasa.gov/dataset/MUR-JPL-L4-GLOB-v4.1)

### NASA GPM IMERG precipitation estimates

- Cluster: 3
- Provider: NASA GPM / PPS / GES DISC
- Use: Global precipitation estimates include Seychelles and WIO for runoff/storm context. Product metadata verified; authentication depends on distribution route.
- Access (login): NASA login
- Format: HDF5 / NetCDF
- Link: [gpm.nasa.gov](https://gpm.nasa.gov/data/imerg)

### Global Fishing Watch apparent fishing activity {#ds-global-fishing-watch}

- Cluster: 3
- Provider: Global Fishing Watch
- Use: AIS/VMS-derived activity covers WIO but misses much small-vessel activity. Downloads require free registration. Non-commercial use only.
- Access (restricted): CC BY-NC 4.0
- Access (login): Registration
- Link: [globalfishingwatch.org](https://globalfishingwatch.org/dataset-and-code-fishing-activity/)

### GSHHG global shoreline database v2.3.7 {#ds-gshhg}

- Cluster: 1
- Provider: GSHHG authors / Generic Mapping Tools
- Use: Global shoreline includes WIO islands. Anonymous partial download verified. LGPL-3.0; retain notices and attribution.
- Access (free): LGPL-3.0
- Format: Shapefile
- Link: [github.com/GenericMappingTools](https://github.com/GenericMappingTools/gshhg-gmt/releases/tag/2.3.7)

### Natural Earth 1:10m coastline {#ds-natural-earth-coastline}

- Cluster: 1
- Provider: Natural Earth
- Use: Global small-scale coastline covers WIO but may omit small Seychelles features. Anonymous partial download verified. Unsuitable for navigation or engineering.
- Access (free): Public domain
- Format: Shapefile
- Link: [naturalearthdata.com](https://www.naturalearthdata.com/downloads/10m-physical-vectors/)

### OpenStreetMap geographic features, Seychelles extract {#ds-osm-seychelles}

- Cluster: 1
- Provider: OpenStreetMap contributors / Geofabrik
- Use: Covers mapped Seychelles coast and infrastructure with variable volunteer completeness. HTTP 206 range sample verified. ODbL 1.0.
- Access (free): ODbL 1.0
- Format: OSM PBF
- Link: [geofabrik.de](https://download.geofabrik.de/africa/seychelles-latest.osm.pbf)

### PSMSL monthly mean sea level, Point La Rue {#ds-psmsl-point-la-rue}

- Cluster: 1
- Provider: Permanent Service for Mean Sea Level / NOC
- Use: Point La Rue, Seychelles (-4.667, 55.533), station 1846. Anonymous 512-byte data sample verified. Reference datum and QC flags matter.
- Access (free): Free access, cite PSMSL
- Format: Semicolon-delimited text
- Link: [psmsl.org](https://psmsl.org/data/obtaining/stations/1846.php)

### Copernicus DEM GLO-30 digital surface model {#ds-copernicus-dem}

- Cluster: 1
- Provider: ESA / DLR / Airbus; AWS distribution by Sinergise
- Use: Public AWS route needs no account. Seychelles-area objects exist in bucket. DSM supports terrestrial coastal context, not seabed depth.
- Access (free): Copernicus DEM licence
- Format: Cloud-Optimized GeoTIFF
- Link: [registry.opendata.aws](https://registry.opendata.aws/copernicus-dem/)

### Marine Regions IHO Sea Areas v3 {#ds-iho-sea-areas}

- Cluster: 4
- Provider: Flanders Marine Institute (VLIZ) / IHO
- Use: Indian Ocean sea-area boundaries support WIO regional indexing. Registration required. Non-commercial and share-alike conditions apply. Cite DOI 10.14284/323.
- Access (restricted): CC BY-NC-SA 4.0
- Access (login): Registration
- Link: [marineregions.org](https://www.marineregions.org/)

### Global Mangrove Watch v4.1.12 mangrove extent {#ds-mangrove-watch}

- Cluster: 5
- Provider: Aberystwyth University / soloEO / Wetlands International / TNC / JAXA
- Use: 30 m global extent 1985-2025; DN 1=mangrove, 0=non-mangrove. Seychelles applications include coastal blue carbon. Tile download not tested.
- Access (free): JAXA research terms
- Format: GeoTIFF
- Link: [eorc.jaxa.jp](https://www.eorc.jaxa.jp/ALOS/en/dataset/gmw_e.htm)

### UNEP-WCMC Global Distribution of Coral Reefs v4.1

- Cluster: 5
- Provider: UNEP-WCMC / WorldFish / WRI / TNC
- Use: Global tropical reefs include WIO. API sample verified. Contact WCMC before redistribution and for commercial use.
- Access (restricted): WCMC licence, restricted
- Link: [resources.unep-wcmc.org](https://resources.unep-wcmc.org/products/0613604367334836863f5c0c10e452bf)

### UNEP-WCMC Global Distribution of Seagrasses v7.1 {#ds-seagrass}

- Cluster: 5
- Provider: UNEP-WCMC / Frederick T. Short / contributors
- Use: Global occurrence compilation relevant to WIO; local completeness unassessed. Contact WCMC before redistribution and for commercial use.
- Access (restricted): WCMC licence, restricted
- Link: [resources.unep-wcmc.org](https://resources.unep-wcmc.org/products/aaa46cd3d3d640b2916b8f0a0ffe07cb)

### Allen Coral Atlas shallow-reef habitat maps {#ds-allen-coral-atlas}

- Cluster: 5
- Provider: Allen Coral Atlas Partnership / Arizona State University
- Use: Tropical WIO coverage is depth/visibility limited. Capabilities metadata verified; FAQ states downloads require free login. Review redistribution terms.
- Access (free): CC BY 4.0 (see terms)
- Access (login): Login for downloads
- Link: [allencoralatlas.org](https://allencoralatlas.org/)

### Marine Regions Maritime Boundaries and EEZs v12 {#ds-maritime-boundaries}

- Cluster: 5
- Provider: Flanders Marine Institute (VLIZ)
- Use: Global product includes Seychellois EEZ. Registration/disclaimer form observed on access. Boundaries are not a legal determination. CC BY 4.0, cite DOI 10.14284/632.
- Access (free): CC BY 4.0
- Access (login): Registration
- Link: [marineregions.org](https://www.marineregions.org/)

### NOAA Coral Reef Watch daily Degree Heating Weeks v3.1 {#ds-coral-reef-watch}

- Cluster: 5
- Provider: NOAA Coral Reef Watch / NESDIS
- Use: Global accumulated thermal-stress indicator applies to Seychelles bleaching risk. Product page verified; no NetCDF download verified. Distinct derived stress product.
- Access (free): Public NOAA
- Format: NetCDF
- Link: [coralreefwatch.noaa.gov](https://coralreefwatch.noaa.gov/product/5km/index_5km_dhw.php)

### IBTrACS v04r01 global tropical-cyclone best tracks

- Cluster: 5
- Provider: NOAA NCEI / WMO contributing agencies
- Use: Anonymous partial download verified. CSV header inspected. Filter to South Indian Ocean; not an independent regional product.
- Access (free): Public NOAA, cite IBTrACS
- Format: CSV / NetCDF / Shapefile
- Link: [ncei.noaa.gov](https://www.ncei.noaa.gov/products/international-best-track-archive)

### OBIS integrated marine species occurrences {#ds-obis}

- Cluster: 5
- Provider: IOC-UNESCO Ocean Biodiversity Information System
- Use: Bounded API sample verified; returned over 240,000 records including Aldabra observations. Mixed licence across contributing datasets; filter before redistribution.
- Access (login): Free API, mixed licences
- Format: JSON / TSV
- Link: [obis.org](https://obis.org/)

### GBIF integrated biodiversity occurrence records {#ds-gbif}

- Cluster: 5
- Provider: GBIF / contributing publishers
- Use: Seychelles query returned over 530,000 records. Search API needs no login; bulk downloads require free GBIF account. Includes terrestrial records.
- Access (login): Free API, mixed licences
- Format: Darwin Core / CSV
- Link: [gbif.org](https://www.gbif.org/)

### World Database on Protected Areas (WDPA) {#ds-wdpa}

- Cluster: 5
- Provider: UNEP-WCMC / IUCN / Protected Planet
- Use: Global protected-area context relevant to Seychelles marine planning. Account/terms-mediated bulk access not exercised. Does not confirm completeness of Seychelles designations.
- Access (restricted): Protected Planet terms
- Access (login): Account required
- Link: [protectedplanet.net](https://www.protectedplanet.net/)

:::
:::
