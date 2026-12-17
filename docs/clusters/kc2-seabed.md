# KC2 practitioner source text

Original technical text from cluster-2-seabed.html (before the Phase 3 rewrite). Source material for the practitioner details page (Phase 5).

## Distinguish observations from surfaces

 [Bathymetry](glossary.html#term-bathymetry) represents underwater terrain, but a depth grid is not necessarily a recent survey. Global compilations combine soundings, existing grids and predicted terrain. Inspect source information and acquisition history before using a regional product around the Seychelles Bank. Cell spacing describes the output grid, not a guarantee of independent observations at that spacing.
 Select survey methods for the intended use. A single-beam system samples beneath the vessel. A [multibeam echosounder](glossary.html#term-multibeam-echosounder) covers a swath and requires calibrated positioning, motion, timing and sound-speed information. [Side-scan sonar](glossary.html#term-side-scan-sonar) maps acoustic reflectivity and does not alone provide a bathymetric surface.

## Correct the measurement chain

 Acoustic range depends on travel time and sound speed. A [sound-speed profile](glossary.html#term-sound-speed-profile) describes how speed changes with depth and affects ray paths. Surface measurements and deeper profiles serve different parts of the correction chain. Update profiles when conditions change, not merely at a fixed convenient interval.
 Record transducer offsets, vessel draft, positioning corrections, motion measurements and timing offsets. Apply a documented vertical reduction. Investigate cross-line differences and swath-edge behaviour. Retain rejected observations and processing decisions so another practitioner can audit the result.

## Match water-column observations

 A [CTD](glossary.html#term-ctd) measures conductivity, temperature and pressure. Processing derives [salinity](glossary.html#term-salinity) and depth using specified algorithms and assumptions. Keep original measurements, calibration information and quality flags. A satellite surface-temperature estimate, an Argo profile and a coastal instrument can describe different depths and times even when their map positions overlap.
 For a Western Indian Ocean comparison, state the sampling window, depth range and QC rules before combining observations. Distinguish a climatological mean from an event observation. Ocean reanalyses provide coherent estimates constrained by models and observations; they do not remove the need to examine local performance.

## Assess uncertainty and fitness

 Propagate relevant positioning, motion, sound-speed and vertical-reference uncertainties. Report confidence conventions and compare achieved quality with the applicable survey specification. Do not invent a uniform uncertainty for a heterogeneous global grid.
 For Seychelles reef work, ask whether the shallowest areas, steep slopes and narrow channels are resolved. For regional circulation, ask whether water-column sampling and model [resolution](glossary.html#term-resolution) capture the processes of interest. A product suitable for a national overview may fail a site-level impact assessment.

 Practice
 Prepare a survey specification for a hypothetical Seychelles Bank habitat study. Define the area, purpose, reference surfaces, environmental constraints, overlap, independent checks and deliverables. Then identify which parts a GEBCO extract can inform and which require new observations.

## References

 - [GEBCO data products](https://www.gebco.net/)
 - [Argo data guidance](https://argo.ucsd.edu/data/)
