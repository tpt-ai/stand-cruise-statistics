# Stand Cruise Statistics – Free Demo

Browser tool for one variable-radius cruise. Enter the basal area factor and the number of trees tallied in each plot, get the stand mean basal area per acre, standard deviation, confidence interval and sampling error. Static HTML/CSS/JS, no backend, works on GitHub Pages. Nothing is uploaded.

![Demo: plot bars, stand mean and confidence interval](01-demo.png)

**[Buy the full version](https://tpt12.gumroad.com/l/stand-cruise-statistics)** <!-- placeholder: check the listing exists before publishing; also BUY_URL in app.js -->

## What the demo does
- Basal area per acre for each plot (BAF × trees tallied)
- Mean, standard deviation, coefficient of variation, standard error
- Student-t confidence interval at the level you choose (default 95%) and sampling error
- Bar chart of each plot
- Sample data button

## Demo limits
- Variable-radius tally counts only, no DBH
- No plots-needed calculation, trees per acre, export or saved cruises. Those buttons are locked and show an upsell popup.

## Full version
Adds variable-radius and fixed-area plots, DBH per tree (trees per acre from the Bitterlich factor), finite population correction, plots needed for a target error, CSV export, print-to-PDF and saved cruises in your browser.

## Run
Open `index.html` in a browser, or `python -m http.server` and visit http://localhost:8000.

## Licence

Dual-licensed under MIT OR Apache-2.0. See [LICENSE](LICENSE), [LICENSE-MIT](LICENSE-MIT) and [LICENSE-APACHE](LICENSE-APACHE).

The paid full version is sold separately on Gumroad and is not covered by this licence.

## Disclaimer
Estimates only. Statistics assume a random or systematic sample from one stand. Not a timber cruise, volume estimate or valuation. Check the design against your own cruise manual and local inventory rules.
