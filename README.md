# Jazz Practice

A product-preview website for a jazz guitar and bass practice workspace. The interactive examples are silent illustrations of an experience in development.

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
