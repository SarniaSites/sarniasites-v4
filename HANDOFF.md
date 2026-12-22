# Handoff

This is a draft. It is separate from the live sarniasites.com and its dashboard, and shares no code with them.
Every page has `noindex`, so Google ignores it.

## Where things are
- `src/pages.mjs`: all the words and page layouts. Edit here.
- `src/build.mjs`: header, footer, block edges, and the generator.
- `src/site.css`, `src/main.js`: styles and interactions.
- `src/hero3d.js`: the 3D logo (three.js). Falls back to a flat drawing with no WebGL.
- `src/voxel.mjs`: the block drawings, made as SVG at build time.
- `src/photos.mjs`, `src/images.mjs`: photo list and resizing (`npm run images`).
- The HTML in the root folders is generated. Run `npm run build`, then commit the output.

## What changed from version 2
- The hero, logo blocks, colours and font are the same.
- Home: a row of quick answers, a "What we do" section, and every section links to its own page.
- New page `/what-we-do/`, and a page for each client at `/work/<name>/`. Client details are in `WORK` at the top of `src/pages.mjs`: add an entry there and its page is made for you.
- `/get-a-quote/` (was Prices, and the old address redirects) has a quote builder. It never shows a price, because each job is quoted. It sends what was ticked to WhatsApp or the contact form.
- Home has "Try a design with your name on it". The designs are listed in `src/looks.mjs`. Each needs `look-<id>.webp`, `look-<id>-p.webp` (phone) and `look-<id>-t.webp` (thumbnail) in `assets/img`, with the logo left blank, and its headline font in `assets/fonts/looks`. **Never show a real business name, number, photo or job in these.** Roofing, cleaning, electrics and heating are our own drafts with every detail removed. Café, salon and shop were made for this page.
- We serve the Channel Islands (Guernsey and Jersey) and are based in Guernsey. Visits are only offered in Guernsey for now; Jersey is by phone and message.
- We do not sell domains or hosting and do not set up Google Business Profiles. Keep the words clear on that.
- `castle-hero-m.webp` was made by hand with extra sky for phones.
- Client screenshots: `<id>-tall`, `<id>-phone` and `<id>-plong` in `assets/img`. The close-ups (`er-`, `waw-`, `ic-`) are cropped from them.
- Photos with our sites on the screens are stock photos with real screenshots placed in them. The scripts are in SarniaSites/sarniasites-v3 under `tools/`.

## Design rules
- Black, white and green `#35e06b`. No decorative gradients. Green text on white fails contrast, so use green as a fill with black text.
- The logo blocks are the motif: photo edges, reveals, menu icon, page transitions.
- Corners are 8px. No pills, tickers, stat counters or photo captions.
- One font: Host Grotesk. The fonts in `assets/fonts/looks` appear only inside the example designs.
- Dark photo at the top of every page, light below.
- Plain copy. No dashes, slogans or made-up reviews. The only review is Vicki's.

## Before it replaces the live site
1. Forms post to formsubmit.co for hello@sarnia.site. The first message sends an activation email there, which someone has to click. Later, point the forms at the real dashboard instead.
2. Swap the block figures on About for the photo of Toby and Tom.
3. Swap stock photos for our own where we can.
4. Remove `noindex` in `src/build.mjs` and set the real domain.
5. Privacy, Terms and Client login link to the live sarniasites.com.

Photos are from Unsplash (free licence). Island outline from geoBoundaries (CC BY 4.0).
