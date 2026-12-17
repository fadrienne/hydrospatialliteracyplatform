# KC3 practitioner source text

Original technical text from cluster-3-data-quality.html (before the Phase 3 rewrite). Source material for the practitioner details page (Phase 5).

## Identify what the sensor observes

 [Remote sensing](glossary.html#term-remote-sensing) measures a signal from which analysts infer properties. Satellite [ocean colour](glossary.html#term-ocean-colour) requires atmospheric correction and can be affected by clouds, sun glint, suspended matter and shallow seabed reflectance. A chlorophyll estimate near Mahé may not have the same performance as an offshore estimate. Record the product algorithm, processing level and quality masks.
 [Satellite-derived bathymetry](glossary.html#term-satellite-derived-bathymetry) needs calibration and validation within appropriate water clarity, substrate and depth conditions. A plausible-looking depth map does not establish survey quality. Separate training observations from independent validation and report where the model should not be applied.

## Separate resolution from accuracy

 Resolution includes spatial, temporal and spectral detail. Pixel size does not establish [positional accuracy](glossary.html#term-positional-accuracy) or the smallest reliably identifiable feature. Resampling a coarse grid to smaller cells increases the number of cells, not the information content.
 When comparing Western Indian Ocean products, preserve the original support scale and observation interval. Do not combine a monthly regional mean and a short coastal field visit as if they sampled the same event. Document how clouds, missing data and seasonal sampling affect the comparison.

## Interpret vessel telemetry carefully

 [AIS](glossary.html#term-ais) records broadcasts from participating vessels subject to reception and reporting conditions. Some vessels do not transmit, some transmissions are not received and some locations may be erroneous. Apparent fishing classifications add model assumptions to an incomplete observation record.
 Around Seychelles, distinguish observed track density from total marine use. Do not infer the absence of artisanal fishing from an empty AIS layer. Protect identifiable tracks and commercially sensitive information through appropriate aggregation and controlled access. State the observation period and the platform coverage before interpreting a change.

## Use flags and provenance

 A [quality flag](glossary.html#term-quality-flag) encodes checks or suitability specific to a dataset and variable. Read the provider's flag definitions. The same number can mean different things across products. Apply filters explicitly, count excluded observations and retain the selection rules.
 A minimum quality note includes source version, acquisition period, spatial support, reference systems, processing steps, uncertainty, validation and missing-data treatment. Check whether a product changed algorithm between years before interpreting differences as environmental change.

 Practice
 Draft a fitness-for-purpose statement for a Seychelles coral-monitoring briefing using SST, ocean colour and reef habitat information. Specify which indicator each product supports, how dates and scales align, and one inference the products cannot support.

## References

 - [NASA Ocean Color data](https://oceancolor.gsfc.nasa.gov/)
 - [Argo data guidance and quality control](https://argo.ucsd.edu/data/)
