# Dipesh Pradhan, PhD

[English](https://dipsy88.github.io/cv/) · [Norsk](https://dipsy88.github.io/cv/no.html)

The portfolio is a static site with separate English and Norwegian pages. Both versions work under the GitHub Pages project path. Project descriptions and CV downloads are available even when JavaScript is disabled.

## Edit and preview

Use Node.js 20 or later and Python 3. The site build and tests use only Node’s standard library. Python serves the local preview and can regenerate the PDFs.

1. Edit both translations of each entry in [portfolio/profile.mjs](portfolio/profile.mjs). Update the `updated` value when publishing new content. Project dates use `YYYY-MM`. Give a one-month project the same start and end month.
2. If the CV text changed, regenerate all four PDFs. Install ReportLab in a Python virtual environment first.
3. Run `npm test` to build both pages and check the language, project filters, navigation, metadata, local links and PDF page counts.
4. Run `npm start` and open [the preview](http://127.0.0.1:8000/). Rebuild and refresh after editing.

```sh
python3 -m venv ../cv-pdf-env
. ../cv-pdf-env/bin/activate
python3 -m pip install reportlab
npm run pdf
npm test
npm start
```

## Publish

Commit the updated source and PDFs on `main`. With repository write access and the `gh-pages` package installed, run `npm run deploy`. It builds and tests the site, then publishes the contents of `dist/` to the `gh-pages` branch. If using a fresh checkout without the legacy dependencies, run `npm test` followed by `npx gh-pages@5 -d dist --dotfiles` instead. Keep Pages set to the root of `gh-pages`.

## Files

- `portfolio/build.mjs` generates the two pages, metadata and favicon. No framework or bundler is required.
- `portfolio/style.css` and `portfolio/app.js` provide the responsive layout, theme, filters and contact dialog.
- `portfolio/pdf.py` lays out the two-page and four-page CVs. Check the rendered documents after adding new entries, especially the space above each footer.
- `portfolio/assets/` includes Dipesh’s portrait, CV PDFs, DM Sans fonts and license notices. The interface uses Lucide icons stored in `portfolio/icons.json`.
- `src/` and `public/` contain the previous React site for reference. The original development and build commands remain available as `npm run start:legacy` and `npm run build:legacy`. They require the legacy dependencies.

