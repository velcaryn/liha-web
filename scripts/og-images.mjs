#!/usr/bin/env node
/**
 * Renders a real 1200x630 JPEG share preview for every product, into
 * dist/images/og/<slug>.jpg.
 *
 * Why this exists
 * ----------------
 * Before this script, every product page shared the same site-wide OG
 * image (see the old comment this replaced in ProductPage.jsx). That was
 * deliberate: WhatsApp, which is how this shop actually gets shared, does
 * not reliably render WebP previews, and pointing og:image at the product
 * WebP would have contradicted the og:image:type (image/jpeg) and
 * og:image:width/height (1200x630) tags already set for the site-wide image.
 *
 * The fix is not to relax those tags, it is to generate a real 1200x630
 * JPEG per page. Each card is the page's own opening tile at poster size:
 * the Tamil name across the full width, the product in front of it, on the
 * product's own colour. The two articles and the home page get one too.
 * Drawn in the same headless Chrome already installed for
 * scripts/prerender.mjs. No new dependency, nothing new to install on
 * Netlify.
 *
 * Tamil font: the site's own, never the OS.
 * -----------------------------------------
 * The first version of this script rendered Tamil as tofu boxes on
 * Netlify, though it looked fine run locally on a Mac: the fonts it named
 * did not cover Tamil, macOS quietly supplied one of its own, and Netlify's
 * Linux image had none. The cards now use the self-hosted fonts in
 * public/fonts/, which do draw Tamil, and a card whose Tamil face did not
 * load fails the build instead of being photographed.
 *
 * Runs after prerender in `npm run build`. If Chrome cannot be found this
 * fails the same way prerender.mjs does: warn-and-skip locally, hard fail
 * under PRERENDER_STRICT/CI so a broken share preview never ships silently.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, extname } from 'node:path';
import { spawn } from 'node:child_process';

const DIST = 'dist';
const OUT_DIR = join(DIST, 'images', 'og');
const PORT = 4180;
const CDP_PORT = 9334;

const CHROME = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));

const STRICT = process.env.PRERENDER_STRICT === '1' || process.env.CI === 'true';

if (!CHROME) {
  const msg = 'no Chrome binary found. Set CHROME_PATH.';
  if (STRICT) {
    console.error(`FAIL: ${msg} Refusing to ship without share preview images.`);
    process.exit(1);
  }
  console.warn(`WARN: ${msg} Skipping OG image generation - product pages will fall back to the site-wide preview.`);
  process.exit(0);
}

// The real config, so a card can never drift from the catalogue.
const { brand, products } = await import('../src/config/site.js');
if (!products?.length) {
  console.error('FAIL: no products in src/config/site.js.');
  process.exit(1);
}

const allCards = [
  {
    slug: 'home',
    tone: 'green',
    tamil: products[0].tamil,
    name: brand.name,
    subtitle: '100% Pure & Authentic Palm Jaggery',
    line: 'Traditional Palmyra Palm Craftsmanship, Tamil Nadu',
    cut: products[0].slug,
  },
  ...products.map((p) => ({
    slug: p.slug, tone: p.tone, tamil: p.tamil, name: p.name, subtitle: p.subtitle,
    line: brand.name, cut: p.slug, img: p.img, bleed: p.bleed,
  })),
  {
    slug: 'chukku-karupatti-coffee',
    tone: 'soil',
    tamil: 'சுக்கு கருப்பட்டி காபி',
    name: 'Cozy Chukku Karupatti Coffee',
    subtitle: 'Winter Recipe & Classical Tamil Wisdom',
    line: brand.name,
    photo: '/images/chukku-karupatti-coffee.webp',
  },
  {
    slug: 'diwali-sweets-karupatti',
    tone: 'kumkum',
    tamil: 'பாரம்பரிய இனிப்புகள்',
    name: 'Festive & Heritage Sweets',
    subtitle: 'Athirasam & Kanyakumari Munthiri Kothu with Pure Jaggery',
    line: brand.name,
    cut: 'diwali-collage',
  },
];

mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.woff2': 'font/woff2',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Serves dist/ plus one virtual route per card.
const server = createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const match = urlPath.match(/^\/__og\/([a-z0-9-]+)$/);
  if (match) {
    const p = allCards.find((x) => x.slug === match[1]);
    if (!p) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(cardHTML(p));
    return;
  }
  let file = join(DIST, urlPath);
  if (!existsSync(file)) { res.writeHead(404).end('not found'); return; }
  try {
    const buf = readFileSync(file);
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' });
    res.end(buf);
  } catch {
    res.writeHead(404).end('not found');
  }
});

// The same colours as the .tone-* classes in src/index.css.
const TONES = {
  green: ['#0f4434', '#f4b71e', '#fcfdf6'],
  turmeric: ['#f4b71e', '#0f4434', '#2b150b'],
  leaf: ['#dbe6b4', '#1c6446', '#2b150b'],
  rose: ['#f3b8c2', '#b3214f', '#2b150b'],
  kumkum: ['#b3214f', '#f3b8c2', '#fcfdf6'],
  soil: ['#3a1d10', '#f4b71e', '#fcfdf6'],
};

function cardHTML(p) {
  const [ground, name, ink] = TONES[p.tone] || TONES.green;
  const hasCut = p.cut && existsSync(join(DIST, `images/cutouts/${p.cut}-900.webp`));
  const picture = p.photo
    ? `<img class="photo" src="${p.photo}" />`
    : `<img class="cut${p.bleed ? ' cut--flush' : ''}" src="${hasCut ? `/images/cutouts/${p.cut}-900.webp` : p.img}" />`;
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: 'Anek Tamil'; font-weight: 700; src: url('/fonts/anek-tamil-700-tamil.woff2') format('woff2'); unicode-range: U+0964-0965, U+0B82-0BFA, U+200C-200D, U+25CC; }
  @font-face { font-family: 'Anek Tamil'; font-weight: 700; src: url('/fonts/anek-tamil-700-latin.woff2') format('woff2'); unicode-range: U+0000-00FF, U+2000-206F; }
  @font-face { font-family: 'Mukta Malar'; font-weight: 600; src: url('/fonts/mukta-malar-600-latin.woff2') format('woff2'); }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: ${ground}; color: ${ink}; font: 600 30px/1.3 'Mukta Malar'; }
  .name { position: absolute; top: ${p.photo ? 56 : 30}px; left: 60px; font: 700 100px/1.16 'Anek Tamil'; color: ${name}; white-space: nowrap; transform-origin: 0 0; }
  .cut { position: absolute; right: 44px; bottom: 26px; max-width: 600px; max-height: ${p.cut === 'diwali-collage' ? 490 : 412}px; }
  /* A photo whose subject runs off its left side is mirrored, so the cut side
     meets the edge of the card. The mask leaves out the prop in its corner and
     fades the prop's shadow, which a straight cut would show as a line. */
  .cut--flush { right: 0; bottom: 20px; max-width: 640px; max-height: 520px; transform: scaleX(-1); mask: linear-gradient(#000 0 0) 100% 100% / 66% 60% no-repeat, linear-gradient(transparent, #000 11%) 0 100% / 34.2% 52% no-repeat; }
  .photo { position: absolute; top: 0; right: 0; width: 430px; height: 630px; object-fit: cover; object-position: 50% 60%; }
  .copy { position: absolute; left: 60px; bottom: 48px; width: ${p.photo ? 640 : 530}px; }
  h1 { font: 700 76px/1.02 'Anek Tamil'; margin-bottom: 14px; }
  .line { display: flex; align-items: center; gap: 16px; margin-top: 26px; font-size: 26px; }
  .line img { width: 60px; height: 60px; border-radius: 50%; }
</style></head>
<body>
  <div class="name" lang="ta">${p.tamil}</div>
  ${picture}
  <div class="copy">
    <h1>${p.name}</h1>
    <p>${p.subtitle}</p>
    <div class="line"><img src="/images/logo.webp" />${p.line}</div>
  </div>
  <script>
    (async () => {
      const el = document.querySelector('.name');
      // load() resolves to an empty list when no face covers the text, and
      // rejects when the file is missing. Either way this never says ready.
      const faces = await document.fonts.load("700 100px 'Anek Tamil'", el.textContent);
      if (!faces.length) return;
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode()));
      const room = ${p.photo ? 650 : 1080};
      el.style.fontSize = Math.min(262, 100 * room / el.getBoundingClientRect().width) + 'px';
      document.documentElement.dataset.ready = '1';
    })();
  </script>
</body></html>`;
}

const cdp = async (method, params, ws, state) =>
  new Promise((resolve) => {
    const id = ++state.id;
    state.pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });

(async () => {
  await new Promise((r) => server.listen(PORT, r));

  const chrome = spawn(CHROME, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--user-data-dir=.prerender-og-profile',
    '--no-first-run', '--no-default-browser-check',
    '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=1',
  ], { stdio: 'ignore', detached: false });

  let target = null;
  for (let i = 0; i < 40; i++) {
    await sleep(300);
    try {
      const r = await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?http://127.0.0.1:${PORT}/`, { method: 'PUT' });
      if (r.ok) { target = await r.json(); break; }
    } catch { /* chrome still starting */ }
  }
  if (!target) {
    chrome.kill(); server.close();
    console.error('FAIL: could not reach Chrome DevTools for OG image generation.');
    process.exit(1);
  }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  const state = { id: 0, pending: new Map() };
  ws.addEventListener('message', (ev) => {
    const d = JSON.parse(ev.data);
    if (d.id && state.pending.has(d.id)) { state.pending.get(d.id)(d.result); state.pending.delete(d.id); }
  });
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));

  await cdp('Emulation.setDeviceMetricsOverride', {
    width: 1200, height: 630, deviceScaleFactor: 1, mobile: false,
  }, ws, state);

  const results = [];
  for (const p of allCards) {
    await cdp('Page.navigate', { url: `http://127.0.0.1:${PORT}/__og/${p.slug}` }, ws, state);
    // Ready means the Tamil face really loaded and every picture decoded.
    // Usually a fraction of a second. The limit is 15 seconds because the
    // machine that builds the live site is far slower than a laptop.
    let ready = false;
    for (let i = 0; i < 150 && !ready; i++) {
      await sleep(100);
      const r = await cdp('Runtime.evaluate', {
        expression: `location.pathname === '/__og/${p.slug}' && document.documentElement.dataset.ready === '1'`,
        returnByValue: true,
      }, ws, state);
      ready = r?.result?.value === true;
    }
    if (!ready) {
      console.error(`FAIL: the ${p.slug} card never finished loading its Tamil font or pictures. Refusing to ship it.`);
      ws.close(); chrome.kill(); server.close();
      process.exit(1);
    }
    await sleep(120);
    const shot = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 88 }, ws, state);
    if (!shot?.data) {
      console.error(`FAIL: could not capture OG image for ${p.slug}.`);
      ws.close(); chrome.kill(); server.close();
      process.exit(1);
    }
    const outPath = join(OUT_DIR, `${p.slug}.jpg`);
    writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
    results.push([p.slug, (Buffer.byteLength(shot.data, 'base64') / 1024).toFixed(0)]);
  }

  ws.close();
  try { await fetch(`http://127.0.0.1:${CDP_PORT}/json/close/${target.id}`); } catch {}
  chrome.kill();
  server.close();

  for (const [slug, kb] of results) {
    console.log(`OK: og image for ${slug.padEnd(24)} ${kb} KB`);
  }
})().catch((e) => {
  console.error('FAIL:', e.message);
  process.exit(1);
});
