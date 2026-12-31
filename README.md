# Northlight: news portal POC

A front-end proof of concept for a modern news portal. No build step and no dependencies: plain HTML, CSS and JavaScript modules, hosted on GitHub Pages.

**All stories, people, places and figures are fictional sample content.**

## Features

- Editorial home page with a lead story, live updates, a quick brief and section rows
- Section pages, article pages and related stories
- Instant search (press `/`)
- Saved stories, text size and theme, remembered in the browser
- Read aloud, copy link and reading progress on articles
- Light and dark themes, keyboard support, responsive from 360px

## Run locally

```bash
python3 -m http.server 4817
```

Then open http://localhost:4817. A server is needed because browsers block JavaScript modules on `file://`.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page shell: header, footer, search dialog |
| `css/styles.css` | Design tokens, layout and themes |
| `js/data.js` | Sample sections, stories and live updates |
| `js/art.js` | SVG illustrations for stories |
| `js/app.js` | Router, views and interactions |

## Next steps beyond the POC

Replace `js/data.js` with a CMS or API. Hash routes (`#/story/...`) suit static hosting, but a production site should use server-rendered URLs for search engines and link previews.
