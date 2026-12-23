# Auwal Musa, PhD

[Scientific website](https://auwalmusa.github.io/) · [Data analytics portfolio](https://auwalmusa.github.io/analytics/) · [Battery Diagnostics](https://github.com/auwalmusa/battery-diagnostics)

This static GitHub Pages site brings together my work in electrochemistry, battery diagnostics, scientific software and public data analysis. The analytics page retains the original energy, manufacturing, NHS and SQL projects.

## Preview locally

Run this from the repository root, then open http://localhost:8000/ and http://localhost:8000/analytics/.

```shell
python -m http.server 8000 --bind 127.0.0.1
```

The site uses plain HTML, CSS and JavaScript with local DM Sans fonts. No build or package installation is required. Both pages work without JavaScript. JavaScript enables the measurement cursor, colour preference and redirects for old analytics section links.

## Field data

The graph uses the [System 14 extract](https://github.com/auwalmusa/battery-diagnostics/blob/main/examples/README.md) from Joachim Schaeffer, Eric Lenz, Duncan Gulla, Martin Z. Bazant, Richard D. Braatz and Rolf Findeisen (2024), [Lithium-Ion Battery Field Data](https://doi.org/10.5281/zenodo.13715694), licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).

The analysis selects noon on 12 August 2018 to noon on 13 August 2018 and sums the eight cell readings at each timestamp. The SVG plots the extrema in one-minute blocks. The cursor uses all 17,281 samples. The data in assets/system14.js contain pairs of unsigned little-endian 16-bit integers in millivolts, pack first and cell sum second, encoded as base64.

To check a change, [rebuild the trace](https://github.com/auwalmusa/battery-diagnostics#quick-start) and compare each pair in order. The first Cell 1 minimum is sample 10,815 counting from zero. At 03:01:15 the pack reads 26.680 V and the cells sum to 24.004 V. Resetting the chart should restore that sample.

The [NHS trend](https://github.com/auwalmusa/nhs-ae-performance-analysis/blob/main/reports/sql_answers.md) uses NHS England monthly provider data for October 2025 through March 2026, under the [Open Government Licence](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). The [DM Sans licence](assets/OFL.txt) accompanies the local fonts.
