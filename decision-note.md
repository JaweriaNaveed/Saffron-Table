# Decision note

Saffron Table is designed mobile-first because many customers order from budget phones. The base layout is a single readable column; wider screens add columns only when there is room for text, prices and buttons.

I used vanilla JavaScript because the site needs only three small behaviours: navigation, menu filtering and WhatsApp ordering. A framework would only add cost. The menu and hours are written in HTML, so they remain readable if JavaScript fails.

The photographs were recompressed as WebP, with smaller versions for large images, menu photos and thumbnails. The hero loads with high priority, while images further down load lazily. Width and height attributes reserve space and reduce layout shifts.

To keep the original Figma identity, I included three small local font files: Bodoni Moda for headings and Manrope for body text. They avoid external requests but add some weight. The menu photographs expand upward on hover only for mouse users, without moving text. On phones, menu items become a compact list with the photo beside the price. Buttons are at least 44 pixels high, focus outlines are visible, and the selected filter uses underline as well as colour.

The main trade-off is restraint. Motion is limited to one menu hover effect, and there is no embedded map or shopping cart. Both would add weight on slow 3G. A Google Maps link and WhatsApp ordering, currently in demo mode, cover the same needs simply.
