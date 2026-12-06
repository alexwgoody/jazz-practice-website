# Shed Lab

A product-preview website for Shed Lab, a jazz guitar and bass practice workspace, with a private online pilot. The interactive examples are silent illustrations of an experience in development.

## Preview

Open `index.html` in a browser. Keep `styles.css` and `script.js` beside it. There are no dependencies or build steps.

## GitHub Pages

This folder is the complete public package. Place its contents at the root of the selected website repository.

After authorizing publication, use the repository's Settings > Pages screen. Choose **Deploy from a branch**, select the publishing branch, and use **/(root)** as the folder. Save the setting. The included `.nojekyll` file keeps this a plain static site.

Relative asset links support a project URL as well as a domain root. No repository name, account name or custom domain is hardcoded. See [GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Contents

- `index.html`: product page and original musical examples
- `styles.css`: responsive light and dark designs
- `script.js`: visual study controls, guide-tone transposition and practice-view interactions
- `.nojekyll`: static-site marker
- `.gitignore`: local-file exclusions

Typography uses system font families with fallbacks. The site loads no external fonts, tracking scripts or remote media. The hosting provider may keep its own access logs.

## Keeping this in step

The app repository (`alexwgoody/jazz-practice`) holds the facts this page draws on: `docs/product-facts.json`, the README and the user guide. When the app changes what a player can do, update the README and this page together. Check the text here with `python3 ops/docs_sync.py check --website <path to this folder>` from the app repository.
