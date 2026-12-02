# Beyond the Yearly Average

DSC 106 final project.

**Team:** David Yang, Nam Ngo, Jun Tao Wang, Eric Che.

An explorable explanation comparing projected warming near four locations, across three emissions pathways and twelve calendar months. Built with D3.js v7, HTML, and CSS. No build step, API key, or external runtime dependency is required; D3 is vendored locally.

## Run locally

From this directory:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Opening `index.html` directly with `file://` will not load the CSV files in most browsers.

## Interactions

- Drag or use the arrow keys to rotate the globe. Scroll over it or use plus and minus to zoom. Choose a city and open its warming story.
- In Monthly reveal, open up the annual averages for London under SSP5-8.5 and New York under SSP1-2.6. Use Compare two cities to choose any two of the four cities under the same pathway (SSP2-4.5). Select any month to inspect the gap.
- In Warming over time, the colored table below the trend compares all four cities for the selected years. The trend, table, and seasonal chart share the location, pathways, and years. Set the range with the year form, presets, or by dragging the trend chart.
- Open the monthly data table in Data & methods, or download the annual and monthly CSVs.

## Data and calculations

CMIP6 CESM2 / NCAR, monthly near-surface air temperature (`tas`, Amon), member `r4i1p1f1`, native grid `gn`. Historical baseline: 1985–2014. Scenarios: SSP1-2.6, SSP2-4.5, SSP5-8.5, 2015–2100.

Source catalog: https://storage.googleapis.com/cmip6/cmip6-zarr-consolidated-stores.csv

Exact source stores and versions: `data/source_metadata.json`.

`data/climate_monthly.csv` retains original temperatures in Celsius and source/grid identifiers. Annual means in `data/climate_annual.csv` are weighted by no-leap calendar days. Anomalies subtract the 1985–2014 annual baseline. Trailing averages require 20 complete future years and first appear in 2034. Seasonal changes subtract each calendar month's historical baseline from the same month's average across selected years. The location table averages annual anomalies over those same selected years.

These are coarse nearest-grid-cell outputs from one model member, not observed city temperatures, an ensemble uncertainty range, probabilities, or preindustrial global warming values.

## GitHub Pages

Keep `index.html`, `app.js`, and `style.css` at the repository root. Publish the `main` branch, root folder, in Settings → Pages. `.nojekyll` avoids Jekyll processing. The repository link is in the page footer.

## Credits

D3 v7, copyright Mike Bostock, ISC license (license notice retained in `vendor/d3.min.js`).

Globe outlines use Natural Earth’s public-domain 1:110m land data.
