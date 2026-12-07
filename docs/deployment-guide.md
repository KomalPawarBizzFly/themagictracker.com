# Deployment Guide — The Magic Tracker

## Prerequisites
- Node.js 20+ (tested on Node v24.22.0)
- npm 10+

## Commands
```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run start
```

## Static / Vercel / Node Hosting
- The application pre-renders all 300 routes + `sitemap.xml` + `robots.txt` during `npm run build`.
- Deploy directly to Vercel, Netlify, Cloudflare Pages, or any Node.js container running `npm run start`.
- Set `NEXT_PUBLIC_SITE_URL=https://themagictracker.com` if overriding the default domain.
