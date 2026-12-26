# Threat Intel Blogs — Mokbel’s Analyst Notebook

Personal field notes on cyber threat intelligence, SOC practice, infrastructure hunting, and defensive security by **Abdelrahman Mokbel**.

- **Live site:** [mokbel0.github.io/threat-intel-blogs](https://mokbel0.github.io/threat-intel-blogs/)
- **Repository:** [github.com/mokbel0/threat-intel-blogs](https://github.com/mokbel0/threat-intel-blogs)
- **GitHub profile:** [github.com/mokbel0](https://github.com/mokbel0)
- **LinkedIn:** [linkedin.com/in/abdelrahman-mokbel1](https://www.linkedin.com/in/abdelrahman-mokbel1)

## Design & Structure

Built with plain HTML, CSS, and JavaScript — no frameworks, no build step, and no external CDN requests. Typography (`Newsreader`, `IBM Plex Sans`, and `IBM Plex Mono`) is self-hosted under `assets/fonts/` with its OFL license files.

| File | Purpose |
| --- | --- |
| `index.html` | Home page, working method dossier, filterable field-note index, analyst bio, and contact band |
| `article.html` | Single field-note reader with sticky contents rail, reading progress, mobile TOC, and 404 state |
| `styles.css` | Editorial paper & night theme tokens, self-hosted `@font-face` rules, and responsive layouts |
| `site-config.js` | Single source of truth for identity, role, bio, current desk items, and links |
| `articles.js` | Field-note entries (including `legacySlugs` redirect support for older shared links) |
| `site.js` | Identity binding, theme toggle (`paper` / `night`), tag filtering, search, TOC tracking, and progress bar |
| `assets/favicon.svg` | Personal monogram mark (M + node/pivot signal dot) |
| `assets/og-card.png` | 1200×630 Open Graph / social preview card |

## Run Locally

Open PowerShell in this folder and serve the files with Python:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Add a New Field Note

Edit `articles.js` and prepend a new object to `window.ARTICLES`:

- `slug` — unique URL identifier (used in `article.html?id=<slug>`)
- `legacySlugs` — optional array of old slugs that automatically redirect to `slug`
- `series`, `title`, `summary`, `level`, `readTime`, `tags`, `date` (`YYYY-MM-DD`)
- `body` — semantic HTML content (`h2` headings automatically generate the Table of Contents)

Verify all references, distinguish evidence from assumption, and never publish confidential or internal indicators.

## License

Self-hosted font license texts are included in `assets/fonts/licenses/`.
