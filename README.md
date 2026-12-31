# Northlight: news portal POC

**Live site:** https://fullstacksamk.github.io/news-portal-poc/

A front-end proof of concept for a modern news portal. No build step and no dependencies: plain HTML, CSS and JavaScript modules, hosted on GitHub Pages.

**All stories, people, places and figures are fictional sample content.**

## Features

- Editorial home page with a lead story, live updates, a quick brief and section rows
- Section pages, article pages and related stories
- Instant search (press `/`)
- Saved stories, text size and theme, remembered in the browser
- Read aloud, copy link and reading progress on articles
- Light and dark themes, keyboard support, responsive from 360px

## Tech stack

Plain web technologies, with no framework, dependencies or build step.

| Area | What it uses |
| --- | --- |
| Pages | HTML5, as a single-page app |
| Styling | Plain CSS, with variables for the light and dark themes |
| Logic | Vanilla JavaScript (ES modules) |
| Navigation | Small custom hash router (`#/story/...`) |
| Content | Sample stories in `js/data.js`, with no database or API |
| Images | SVG illustrations drawn in code |
| Saved stories and settings | Browser `localStorage` |
| Read aloud | Browser Web Speech API |
| Fonts | Google Fonts: Schibsted Grotesk and Source Serif 4 |
| Hosting | GitHub Pages, from the `main` branch |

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

## Limits and next steps

There is no backend, so the POC has no logins, story editor, comments or real news feed. Hash URLs suit static hosting but are weak for search engines and link previews.

For a production version:

- Move to Next.js with TypeScript for server-rendered pages and clean URLs
- Replace `js/data.js` with a CMS, or an API built with NestJS and Prisma
- Carry over the design and CSS, and rewrite the page code as React components
- Use a host such as Vercel for server-side features, which GitHub Pages cannot run
