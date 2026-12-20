# G7FWE / M5MC · VHF Contest Results

A static, searchable archive of 138 RSGB records across 17 contests from 2004 to 2026. The archive includes 53 direct entries, 64 operator credits, 14 single-band standings and 7 additional records. The underlying reports were checked on 20 December 2026.

## Preview

Open `index.html` in a browser with the other files in the same folder. No installation, build process, server or API key is needed. The filters, sorting and CSV download run in the browser. The original RSGB reports require internet access.

## Publish with GitHub Pages

1. Extract the ZIP. Put its contents at the top level of the repository on the `main` branch. Keep the `type` folder with its font files and licences. The file `index.html` should be at the root.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.
3. Visit the address shown in Pages settings. Check that the page shows 138 results. Selecting M5MC/P, 144 MHz and 2022 together should give 10 records, including one series standing.
4. Before changing the web address, verify your domain in your GitHub account's Pages settings. Keep the verification TXT record in place. Add the verified domain in the repository's Pages settings before pointing its web records to GitHub. Keep the existing mail records and nameservers intact.
5. Follow [GitHub’s custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) to configure both the root domain and www. Once the certificate is ready, enable **Enforce HTTPS** and test both addresses.

The site is designed for public viewing. GitHub Pages on a personal account publishes the results and their underlying data publicly, even when the repository is private. No login is built into these files. The ZIP contains no domain binding.

## Maintain the archive

- `results.js` holds the results, notes and source URLs. Keep records in newest-first order for consistent sorting where dates match.
- `archive.js` contains the callsign and band options, filters, sorting logic and CSV export.
- `app.js` handles the interface. `index.html` contains the archive totals, checking date and guide. Update those figures when adding results.
- `style.css`, `mark.svg`, `radio.svg` and `type/` supply the layout, artwork and fonts. Retain the bundled font licences.

The published files are a snapshot. Changes pushed to the selected publishing branch update the website. New contest results must be added to the data.

[RSGB VHF results](https://www.rsgbcc.org/vhf/results/resindex.shtml) · [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
