# Masantol, Pampanga — Official Info & Tourism Website

Built with Vite + React. Colors: green, yellow and white.

## Run it

```bash
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint
```

## Where things are

| What | Where |
|------|-------|
| All website text (facts, mayor, festivals, contact) | `src/data/siteContent.js` |
| Colors, fonts, spacing (design tokens) | `src/styles/global.css` |
| Pages (each with its own CSS file) | `src/pages/*.jsx` + `src/pages/*.css` |
| Shared parts (header, footer, banners) | `src/components/` |
| Photos | `src/assets/images/` |

## Before going live

Replace the placeholders in `src/data/siteContent.js` (anything in `[square brackets]`):
- Municipal Hall street / barangay address
- Office hours
- Official hotline and email
- `facebookUrl` (must start with `https://`)
- Add a photo of the Mayor if available

## Security

- No user input, no `dangerouslySetInnerHTML`, no third-party scripts; fonts are self-hosted.
- A Content-Security-Policy `<meta>` tag is added to the production build (`vite.config.js`).
- Security headers for hosting: `public/_headers` (Netlify / Cloudflare Pages) and `vercel.json` (Vercel).
- Source maps are not published.
- Run `npm audit` after installing or updating packages.
