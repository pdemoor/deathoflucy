# Death of Lucy

One-page site for the book by Peter DeMoor, at https://www.deathoflucy.com. Plain HTML, CSS and JS with no build step. Vercel deploys it from `main`.

## Kindle link

`KINDLE_URL` is the first constant in `script.js`.
- Empty (`""`): the page shows "Coming soon", which is not clickable.
- Set to the store URL: the page shows a "Buy on Kindle" link.

## Style

- Match the cover and video: black `#000000`, cream `#FEF1D7`, gold `#FDBF30`.
- Map accents only, never general page colours: sand `#F8E5A0`, water blue `#9CCAE0`, trail red `#9E2A24`. Trail red is too dark for text on black.
- Flat colour, thin gold rules, wide-spaced serif capitals, italic tagline, lots of black space.
- Playfair Display only, self-hosted in `assets/fonts`.
- No gradients, glows, shadows, rounded cards, stock images, emoji or new illustrations.
- Never redraw or alter `cover.jpg` or `symbol.png`.

## Content

- Kindle ebook is the only format to mention. No price or release date.
- Never invent a synopsis, reviews, quotes or author bio.
- No email signup, analytics, cookies or external requests.
- Chapter start times are the `data-time` values in `index.html`. Change the `#t=` value in the same link to match.
- Keep the page accessible: alt text, visible keyboard focus, good contrast, reduced motion.
