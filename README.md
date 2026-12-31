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

## Production tech stack (planned)

The target stack for the full product. None of this is built yet; this repo holds the front-end POC.

| Layer | Technology | Why |
| --- | --- | --- |
| Web app | Next.js (App Router), React, TypeScript | Server-rendered pages for SEO, link previews and fast first load |
| Styling | Tailwind CSS, Radix UI | Consistent design tokens and accessible components |
| Newsroom CMS | Sanity | Drafts, scheduling, live preview, roles and an image CDN |
| API | NestJS, REST with OpenAPI | Accounts, saved stories, comments, newsletters and alerts |
| Database | PostgreSQL, Prisma | Reliable relational data with typed queries and migrations |
| Cache and jobs | Redis, BullMQ | Fast reads, rate limits and background work such as email |
| Search | Typesense | Fast, typo-tolerant search with filters |
| Sign-in | OAuth 2.0 / OpenID Connect, secure HTTP-only cookies | Google, GitHub and Microsoft login, with roles for staff |
| Live updates | Server-Sent Events | Breaking news without polling |
| Email | Amazon SES | Newsletters and account messages |
| Hosting | Vercel (web), AWS ECS Fargate (API), RDS, ElastiCache | Global CDN at the edge and an API that scales under traffic spikes |
| Infrastructure | Docker, Terraform | Repeatable environments |
| CI/CD | GitHub Actions, Nx monorepo | Tests on every pull request, preview deploys and shared types |
| Testing | Jest, React Testing Library, Playwright, k6 | Unit, component, end-to-end and load tests |
| Monitoring | Sentry, OpenTelemetry, Grafana | Errors, traces and performance |
| Analytics | PostHog | Reader behaviour, feature flags and A/B tests |

### How it fits together

```mermaid
flowchart LR
  R[Readers] --> W[Next.js on Vercel]
  E[Editors] --> S[Sanity CMS]
  S -->|publish webhook| W
  S -->|publish webhook| A[NestJS API]
  W --> S
  W --> A
  A --> P[(PostgreSQL)]
  A --> C[(Redis and BullMQ)]
  A --> T[Typesense]
  C --> M[Amazon SES]
```

Sanity owns articles. PostgreSQL owns reader data. Publishing refreshes only the affected pages and updates the search index.

### Production standards

- **SEO:** clean URLs, `NewsArticle` structured data, news sitemap and RSS
- **Performance:** Core Web Vitals in the "good" range on mobile
- **Accessibility:** WCAG 2.2 AA
- **Security:** content security policy, rate limiting, managed secrets, dependency scanning and audit logs
- **Privacy:** consent before analytics, plus data export and deletion

### Build order

1. **Launch:** Next.js, Sanity, SEO, CI/CD and monitoring
2. **Readers:** NestJS API, PostgreSQL, sign-in, saved stories and search
3. **Growth:** Redis jobs, newsletters, live updates, comments and experiments

## Current POC stack

Plain HTML, CSS and JavaScript modules with no build step, sample content in `js/data.js`, and GitHub Pages hosting. It has no backend, so saved stories and settings stay in the browser.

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
