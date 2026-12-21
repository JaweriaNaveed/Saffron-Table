# Testing report (final build, 21 December 2026)

Environment: headless Chromium on Linux with a local server. No physical phone was used.

## Functional and responsive
| Check | 360px | 1440px |
|---|---|---|
| Horizontal overflow | none | none |
| Filters All / Desi / BBQ / Drinks | 8 / 3 / 3 / 2 | 8 / 3 / 3 / 2 |
| Tab stops walked | 31 | 36 |
| Focused element with outline and unobscured (at its centre) | all | all |
| Buttons and nav links under 44px | none | none |
| Page errors | none | none |

Also passed: Enter on a filter, Space on a dish thumbnail, Enter on the order button, Escape closing the demo dialog and the mobile menu, and the menu hover expansion and reset on desktop. The page also opens directly from `index.html`.

## Colour contrast
Lighthouse's automated colour-contrast audit passed on mobile and desktop. It does not judge every case, such as text over photographs or focus rings.

## Lighthouse 12.8.2, three runs each
| | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | Transfer |
|---|---|---|---|---|---|---|---|---|
| Mobile | 93–94 | 100 | 100 | 100 | 1.8–1.9s | 2.9–3.0s | 0.041–0.057 | 433 KiB |
| Desktop | 100 | 100 | 100 | 100 | 0.5s | 0.7s | 0.016–0.019 | 817 KiB |

Mobile LCP is above the 2.5s target.

## Slow 3G
2000ms latency, 50,000 bytes/s, cache disabled, 360x740 at 2x. 21 requests, 590 KB. First contentful paint 5.2s, DOMContentLoaded 5.1s, load 10.8s. All images, including lazy ones the browser chose to fetch, had arrived by about 17s.

Evidence: `screenshots/slow-3g-evidence.png` and `screenshots/slow-3g-log.json`. The image is generated from Chrome DevTools Protocol data and is not a capture of the DevTools window.

To capture a DevTools view: open the deployed or locally served page, press F12, open Network, tick “Disable cache”, choose “3G” or “Slow 3G”, reload, then screenshot the request list and summary bar.

## Not tested
Physical Android phone and real mobile data, screen reader, other browsers, INP, deployed site, and the real WhatsApp handoff (no official number).
