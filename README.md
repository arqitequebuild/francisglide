# FRANCISGLIDE

Brutalist-minimal, dark-mode, sponsor-grade landing site for **FRANCISGLIDE** — the hands-free Suzuki RFI 150 endurance and lightweight velocity umbrella.

Zero build step. Static HTML, Vanilla CSS, and Vanilla JavaScript deployed via Vercel.

## Structure

- `index.html` — Semantic page markup, SEO/OpenGraph metadata, all 6 core sections (`Hero`, `Conditional Spec Matrix`, `Proof & Archive`, `Social Hub`, `Dispatch Form`, `Footer`)
- `styles.css` — Brutalist-minimal monochrome dark design system with hairline grid, responsive layouts (`375px` to `1440px+`), and `prefers-reduced-motion` support
- `script.js` — Mobile nav drawer, click-to-load YouTube privacy-enhanced embed facade (no autoplay on arrival), and accessible Formspree JSON dispatch with inline validation
- `assets/hero-tarmac.jpg` — Optimized dark straightaway editorial hero backdrop
- `assets/chassis-study.jpg` — Optimized hardware editorial study for the dossier panel (explicitly labeled as non-archive)
- `assets/favicon.svg` — Geometric monochrome favicon
- `vercel.json` — Clean URLs, basic security headers, and immutable asset caching
- `robots.txt` — Basic crawler directives

## Wired Destinations

- **Primary Proof / 23-Mile Run:** `https://www.youtube.com/watch?v=dggbecSkz2c&t=19s`
- **YouTube Channel:** `https://www.youtube.com/@FrancisGlide`
- **Facebook:** `https://www.facebook.com/francisglide/`
- **TikTok:** `https://www.tiktok.com/@francisglide`
- **Instagram:** `https://www.instagram.com/francisglide/`
- **Formspree Endpoint:** `https://formspree.io/f/xgayqeyw`

## Local Preview

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

## Deployment (Vercel)

Framework preset: **Other** (no build command, output directory `.`).

## Manual Verification Checklist

- Confirm a live test submission through the `#dispatch` form reaches the configured Formspree inbox (`https://formspree.io/f/xgayqeyw`).
- Check the deployed Vercel preview URL for OpenGraph unfurl tags (consider updating `og:image` and `twitter:image` to absolute HTTPS URLs once the production domain is finalized).
- Verify mobile and desktop rendering on real devices, including YouTube embed playback on click.
