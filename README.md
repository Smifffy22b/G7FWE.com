# G7FWE / M5MC · VHF Contest Results

[Browse the contest results](https://smifffy22b.github.io/G7FWE.com/)

A static, searchable archive of 138 RSGB records across 17 contests from 2004 to 2026. The archive includes 53 direct entries, 64 operator credits, 14 single-band standings and 7 additional records. The underlying reports were checked on 20 December 2026.

## Preview

Open `index.html` in a browser with the other files in the same folder. No installation, build process, server or API key is needed. The filters, sorting and CSV download run in the browser. The original RSGB reports require internet access.

## Publish updates

GitHub Pages serves the root of [the gh-pages branch](https://github.com/Smifffy22b/G7FWE.com/tree/gh-pages). Save changes on `main`, preview them and merge them into `gh-pages` when ready for publication. Changes on `main` alone leave the live site unchanged.

Check the [Pages deployment](https://github.com/Smifffy22b/G7FWE.com/actions) after publishing. Open the live site and select M5MC/P, 144 MHz and 2022 together. The December 2026 snapshot returns ten records, including one series standing.

Keep `index.html` and `.nojekyll` at the root. If a custom domain is configured in [Pages settings](https://github.com/Smifffy22b/G7FWE.com/settings/pages), preserve the `CNAME` file on the publishing branch.

## Maintain the archive

- `results.js` holds the results, notes and source URLs. Keep records in newest-first order for consistent sorting where dates match.
- `archive.js` contains the callsign and band options, filters, sorting logic and CSV export.
- `app.js` handles the interface. `index.html` contains the archive totals, checking date and guide. Update those figures when adding results.
- `style.css`, `mark.svg`, `radio.svg` and `type/` supply the layout, artwork and fonts. Retain the bundled font licences.

The published files are a snapshot. Changes pushed to the selected publishing branch update the website. New contest results must be added to the data.

[RSGB VHF results](https://www.rsgbcc.org/vhf/results/resindex.shtml) · [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
