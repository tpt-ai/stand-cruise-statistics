# Stand Cruise Statistics - Free Demo

A free browser demo for a variable-radius stand cruise. Enter the basal area factor (BAF) and the number of trees tallied in each plot, and get the stand's mean basal area per acre with standard deviation, standard error, confidence interval and sampling error.

**[Try the free demo](https://tpt-ai.github.io/stand-cruise-statistics/)**

## Screenshots

![Demo, desktop view](01-demo.png)
![Demo after changing the inputs](02-demo-changed.png)
![Upsell popup on a locked feature](03-demo-upsell.png)

## What it does

- Basal area per acre for each plot (BAF x trees tallied)
- Mean, standard deviation, coefficient of variation and standard error
- Student-t confidence interval at your chosen level (default 95%) and sampling error
- Bar chart of each plot
- Sample data

## How to use

1. Load the sample, or enter the BAF and the trees tallied in each plot.
2. Choose the confidence level (default 95%).
3. Read the mean basal area per acre and the confidence interval.
4. Check the bar chart for plot-to-plot variation.

## Free demo and full version

**Free demo includes:**

- Variable-radius tally counts only, no DBH
- No plots-needed calculation, trees per acre, export or saved cruises

**Full version adds:**

- Variable-radius and fixed-area plots
- DBH per tree, with trees per acre from the BAF
- Finite population correction and plots needed for a target error
- CSV export, print-to-PDF and saved cruises in your browser

## Get the full version

**Full version coming soon on Gumroad.** <!-- UPDATE WHEN LISTED: replace this line with [Buy the full version](URL) using the listing's real URL; the expected slug is the repo name. Not live as of 2027-01-01. -->

## Formulas and assumptions

- Plot basal area per acre = BAF x trees tallied.
- Standard error = SD / sqrt(n); confidence interval = mean plus or minus t x standard error, with n - 1 degrees of freedom.
- Full version: tree basal area (sq ft) = 0.005454 x DBH^2 (inches); trees per acre = BAF / tree basal area.

## Privacy

Everything runs in your browser. Nothing you enter is uploaded, sent to a server or saved.

## Run locally

Open `index.html` in a browser (no build step), or run `python -m http.server` in this folder and visit http://localhost:8000.

## Licence

Dual-licensed under MIT OR Apache-2.0. See [LICENSE](LICENSE), [LICENSE-MIT](LICENSE-MIT) and [LICENSE-APACHE](LICENSE-APACHE).

The paid full version is sold separately on Gumroad and is not covered by this licence.

## Disclaimer

Statistics assume a random or systematic sample from one stand. Estimates only, not a timber cruise, volume estimate or valuation. Check the design against your cruise manual and local inventory rules.
