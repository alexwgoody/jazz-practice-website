# ShedLab

The product-preview website for ShedLab, an online jazz practice room: play along with real recordings, loop a section, change the tempo and follow a chart that moves with the music. ShedLab is in development and runs as an invite-only online pilot.

## Preview

Open `index.html` in a browser, with `styles.css` beside it. There are no dependencies, scripts or build steps.

## GitHub Pages

The repository root is the published site. Settings > Pages uses **Deploy from a branch** with the **/(root)** folder; merging to the publishing branch publishes. The `.nojekyll` file keeps it a plain static site. Links are relative, so the site works at a project URL or a domain root.

## Contents

- `index.html`: the page
- `styles.css`: layout and the single dark theme
- `.nojekyll`: static-site marker
- `.gitignore`: local-file exclusions

The page uses system fonts and loads no external fonts, scripts, tracking or remote media. The hosting provider may keep its own access logs.

## Keeping this in step

The app repository (`alexwgoody/jazz-practice`) holds the facts this page draws on: `docs/product-facts.json`, the README and the user guide. The page describes what the app does today, in plain words; anything planned is labelled as in development. Check the text with `python3 ops/docs_sync.py check --website <path to this folder>` from the app repository.
