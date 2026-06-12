# Arco Consultancy — Website

Bilingual (EN / 中文) marketing site for [Arco Consultancy](https://arcohk.com). Built with Next.js 14 (static export) + Tailwind CSS, deployed to Cloudflare Pages.

## Local development

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build (static export)

```bash
npm run build
# output → ./out
```

The `out/` directory is a fully static site — upload to Cloudflare Pages, Netlify, S3, or any static host.

## Cloudflare Pages deployment

1. Connect this GitHub repo to Cloudflare Pages.
2. Build command: `npm run build`
3. Build output directory: `out`
4. Node version: `20` or higher
5. Add custom domain `arcohk.com` from the Pages → Custom domains tab.

## Stack

- **Framework**: Next.js 14 (App Router, `output: 'export'`)
- **Styling**: Tailwind CSS + brand tokens (Deep Brown #3A2E22, Cream #F5F0E8, Gold #B8975A, etc.)
- **Fonts**: EB Garamond, Noto Serif SC, Montserrat (Google Fonts)
- **i18n**: Client-side language context, persisted in `localStorage` (`arco-lang`)
- **Contact form**: [Formspree](https://formspree.io/) — replace `FORMSPREE_ID` in [app/contact/page.jsx](app/contact/page.jsx) with your form ID.

## Sitemap

- `/` — Home
- `/services` — Services
- `/clients` — Clients
- `/about` — About
- `/contact` — Contact

## Brand assets

Logos live in `public/` — `logo-dark-text.png` for light backgrounds, `logo-light-text.png` for dark backgrounds.

---

© 2025 Arco Consultancy Limited
