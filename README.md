# Vanshita Dev · Portfolio

Personal portfolio of Vanshita Dev, Software Developer at IBM.

Live site: https://vanshita-dev-portfolio.vercel.app/

## Stack

- React 19 and TypeScript, built with Vite
- Plain CSS with light and dark themes (follows the system setting, with a toggle that is remembered)
- No UI or animation libraries; scroll reveals use `IntersectionObserver` and respect reduced-motion settings
- Deployed on Vercel

## Run it locally

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

```bash
npm run build     # type-check and build into dist/
npm run preview   # serve the production build locally
```

## Updating the content

All text lives in [`src/data/content.ts`](src/data/content.ts): the intro, stats, experience, projects, skills, education, certifications and links. Components in `src/components/` only handle layout, so most updates are a one-file edit.

- **Resume button:** set `site.resumeUrl` to a public link of your resume (for example a Google Drive file shared as "Anyone with the link"). The Resume buttons stay hidden while it is empty.
- **Photo:** replace `src/assets/vanshita.jpg`.
- **Search and link previews:** the title, description and preview tags are in `index.html`; the preview image is `public/og-image.jpg` (1200×630).

## Project layout

```
index.html              page head: SEO, link previews, fonts, theme script
public/                 icons, preview image, manifest, robots.txt, sitemap.xml
src/data/content.ts     all site text and links
src/components/         Header, Hero, Experience, Projects, Skills, Education, Contact
src/hooks/              theme, scroll reveal, active section in the nav
src/styles.css          all styles and theme colors
vercel.json             Vercel build settings
```
