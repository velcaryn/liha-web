# Add a new product

The follow-this-and-nothing-breaks procedure. Read `docs/PLAYBOOK.md`
first if you have not; the house rules there apply here too (no em dashes,
tokens not raw values, no client data in `src/components/`).

Most of the wiring is derived from `src/config/site.js` now, so the list
below is shorter than it used to be. Steps marked **auto** need nothing
from you, they are listed so you know they happen.

---

## 1. Prepare the photo

Square, 900x900, WebP, under ~150KB, product centred on a clean
background so it matches the others.

```sh
# From a source PNG/JPG of any size. Crop square first if it is not.
cwebp -q 82 source.png -o public/images/<slug>.webp
```

If the source is portrait or landscape, centre-crop to a square before
converting. This square is the original: it feeds the schema and is what
the site falls back to.

## 1b. Lift it off its background

Every product on the site stands on its own colour, in front of its Tamil
name, so it needs a cut-out. On a Mac (macOS 14 or later, with
`pip3 install pillow numpy`):

```sh
python3 scripts/cutouts/make.py <slug>
```

It writes three sizes to `public/images/cutouts/` and records the shape in
`src/config/cutouts.json`. The original photo is never changed. Look at the
result on a dark tile and a pale one: what gives a bad cut-out away is a
light rim. Skip this step and the site shows the plain square instead, which
works but looks out of place.

## 2. Add the product to `src/config/site.js`

Append to the `products` array:

```js
{
  name: 'Product Name',
  slug: 'product-name',          // becomes /product-name/
  tamil: 'தமிழ் பெயர்',            // set huge behind the product
  tone: 'turmeric',              // turmeric, leaf, rose, kumkum or green
  subtitle: 'Short English descriptor',
  img: '/images/product-name.webp',
  badge: { label: 'Short Badge' },
  desc: 'One or two sentences for the home page card.',
  tags: ['Tag One', 'Tag Two', 'Tag Three'],   // exactly 3 reads best
}
```

**Picking a tone.** Colour and text swap sides from one row to the next,
like the strips of a palm-leaf box, so two neighbours should not share a
tone. Choose the one the product shows up best on: pale products on `kumkum`
or `green`, dark ones on `turmeric`, `leaf` or `rose`.

**Two optional fields.** `wordEm` is the width of the longest word of the
Tamil name in the headline face. It is estimated when missing, so add it only
if the name does not fill its tile. `bleed: 'left'` is for a photo whose
subject runs off its left side: it hangs from that corner of the tile, with
the name underneath, so the cut edge is never seen.

**In a combo or a row of tiles.** `pieces` names a second cut-out for a
product with a cropped photo, used wherever tiles stand side by side. `short`
is a shorter text for the home page card, where all cards share one height;
the product page always shows the full `desc`.

**The home page grid.** It is laid out for five products: five across on a
wide screen, one plus four on a tablet, one plus two pairs on a phone. If the
number changes, change the column counts in "The shelf" in
`src/styles/home.css` and check that the last row is full.

**Combos.** They are listed in `combos` in the same file, each with the slugs
of its products. The first is the gift hamper, shown large. The others are
pairs, drawn from the products' own cut-outs, so a new pair needs no picture.
Keep three pairs, or the row on a wide screen has a hole. The order form picks
the combos up by itself: five products and four combos fill its grid of nine.
The hamper picture is made by `scripts/cutouts/group.py`; run it again when a
product in the hamper changes. When a product leaves, take its slug out of
every combo, or the page will not build.

## 3. Add the long-form page copy

Add a matching key to `productPages` in the same file. The slug must match
exactly or the route renders nothing:

```js
"product-name": {
  "h1": "Product Name: A Descriptive, Keyword-Carrying Headline",
  "intro": "Two to four sentences. This is also the meta description and the WhatsApp share text, so front-load the useful part.",
  "sections": [
    ["How it is made", "..."],
    ["What it tastes like", "..."],
    ["How to use it", "..."],
    ["Storage", "..."]
  ]
}
```

Four sections is the house pattern. Keep the copy descriptive and factual. Traditional
use can be described as traditional use; health claims cannot be made.
See the note above `productPages` in the config.

## 4. Add it to the home page ItemList schema

`index.html`, the `ItemList` node in the JSON-LD block. Copy the last
`Product` entry, bump `position`, update name, description and image URL.

This is the one place that still needs a hand edit, because the JSON-LD is
static HTML that no JS runs over before a crawler sees it.

## 5. Add it to `public/sitemap.xml`

```xml
<url>
  <loc>https://lihashop.in/product-name/</loc>
  <lastmod>YYYY-MM-DD</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.9</priority>
</url>
```

Refresh `lastmod` on the home page entry too, since its product list
changed.

## 6. Verify

```sh
npm run verify
```

That runs the brand-leak guard, the fixed-nav guard, the FAQ schema check
and a full build. The build will fail loudly if the new route prerenders
under 200 words, which is the usual sign that step 3 was missed.

Then `npm run preview` and check:

- the new product appears on the home page, its name fills the tile, and the
  last row is not left half empty
- `/product-name/` loads with its tile, order button, details and other products
- the WhatsApp button opens with the right prefilled message
- the share button copies the right URL
- `dist/images/og/product-name.jpg` exists and looks right

## 7. After deploying

```sh
npm run indexnow
```

---

## What happens automatically

- **auto** Routing. `src/App.jsx` looks the slug up in `products`.
- **auto** Prerendering. `scripts/prerender.mjs` reads slugs out of
  `src/config/site.js` and bakes a crawlable HTML file per route.
- **auto** Share preview image. `scripts/og-images.mjs` renders a real
  1200x630 JPEG per product at build time.
- **auto** The phone menu's product links, derived from `products`.
- **auto** The order form's picture options in `ContactSection.jsx`, derived from
  `products`. Only the short badge label is hand-keyed, in `ORDER_BADGES`
  in that file, and it falls back to empty if you skip it.
- **auto** The "Explore our other products" strip on every other product page.

## If you rename or remove a slug

A live slug is an indexed URL. Renaming one without a redirect breaks every
existing link to it, and Netlify serves a hard 404 for unknown paths.

Add a 301 in `netlify.toml`, **above** the `/*` catch-all, before you ship
the rename. There is a worked example in that file from the 2026-09-19
Karuppati to Karupatti rename.
