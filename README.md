# Saffron Table

One-page restaurant website for Gujranwala, built for the assignment **The Restaurant Site That Must Survive a Slow Phone (Variant A)**. The goal is a light, accessible, mobile-first site that leads visitors to the menu and WhatsApp ordering.

## Features
Featured-dish selector, eight dishes with prices and filters, compact menu list on phones, upward-expanding photo arches for mouse users, hours, location and map link, WhatsApp ordering in demo mode.

## Technology and structure
HTML5, CSS3, vanilla JavaScript; no build step. `index.html`, `style.css`, `script.js`, `favicon.svg`, `images/`, `fonts/`, `screenshots/`.

## Run locally
Extract the ZIP and open `index.html` in Chrome.

## WhatsApp demo mode
No official number has been provided, so order buttons show a demo notice and send nothing. To enable ordering, set `whatsappNumber` in `script.js` (country code and number, digits only).

## Responsive and accessibility
Mobile-first layout, skip link, semantic landmarks, visible focus, `aria-expanded` and `aria-pressed`, live status text, native dialog, reduced-motion support. A small floating order button appears only from 1312px, where it sits in the side margin.

## Performance
Local WebP images with small variants for menu photos and thumbnails, lazy loading below the fold, high priority for the featured photo, deferred script, local Latin-subset fonts (Bodoni Moda and Manrope, SIL Open Font License).

## Measured results
Lighthouse mobile: Performance 93–94, other categories 100, LCP 2.9–3.0s. Desktop: 100 in all four. Slow 3G: 590 KB, load 10.8s. Details in `testing-report.md`.

## Deployment (GitHub Pages)
Push the files to a repository, open Settings, Pages, choose “Deploy from a branch”, then `main` and `/root`. The site has not been deployed yet.

## Known limitations
No official phone number or street address; no cart; mobile LCP is above 2.5s; not tested on a physical phone. Food and interior photographs came from the original project files; confirm their source and usage rights before publishing.
