# maryamgad.co.uk

Portfolio site for Maryam Gad. Plain HTML and CSS, built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Updating content

- **Case studies:** one Markdown file each in `src/work/`. Copy an existing file, change the front matter (title, kicker, summary, role, when, context, skills, order) and write the story below it. `order` sets the position on the home page. Remove `draft: true` when it's finished.
- **Name, links, CV, research places:** `src/_data/site.json`.
- **About and contact:** `src/about.md`, `src/contact.njk`.
- **Look:** `src/css/site.css` (colours are at the top).

Content must come from Verified claims in the Career Profile.

## Run locally

    npm install
    npm start
