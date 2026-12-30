import React, { useEffect } from 'react';
import { products, productPages, combos, comboLine, brand, contact, waLink } from '../config/site';
import WhatsAppIcon from './WhatsAppIcon';
import ShareButton from './ShareButton';
import NameTile from './NameTile';
import ProductStrip from './ProductStrip';
import TrustBadges from './TrustBadges';
import Crumbs from './Crumbs';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileNav from './MobileNav';
import SeasonStrip from './SeasonStrip';

/**
 * A single product's own page, served at /karupatti/, /panam-karkandu/ and
 * so on.
 *
 * These exist for search: one URL cannot rank for five different product
 * intents at once, and a page that only repeats the home page card blurb is
 * a thin duplicate. Each page carries its own long-form copy from
 * config/site.js, its own title and description, its own Product schema,
 * and its own share preview image (see scripts/og-images.mjs).
 *
 * Opens on the same tile the product has on the home page, at full size: the
 * product in front of its own Tamil name on its own colour, with everything
 * needed to order beside it. The long-form copy follows, then the rest of the
 * catalogue. Styles are in src/styles/product.css.
 */
export default function ProductPage({ slug, onOpenPolicy }) {
  const product = products.find((p) => p.slug === slug);
  const page = productPages[slug];

  // Per-route head tags. Without a distinct title, description and canonical
  // per URL, these pages compete with the home page instead of ranking on
  // their own terms. Written imperatively because there is no head manager
  // in this stack, and the prerender step bakes the result into each file.
  useEffect(() => {
    if (!product || !page) return;
    // Trailing slash: Netlify serves these as directory index files and
    // 301s /karupatti to /karupatti/. The canonical has to name the URL that
    // actually returns 200, or it points at a redirect and splits the
    // ranking signal between two addresses.
    const url = `${brand.domain}/${slug}/`;
    // Title carries the buying intent, not just the product name: people
    // search "buy karupatti online", not "karupatti liha". Kept under the
    // ~60 characters Google shows before truncating.
    const title = `Buy ${product.name} Online | ${product.subtitle}`;
    // Cut at a word boundary, not mid-word: a description ending "sun-dri"
    // is what a naive slice(0, 155) produces, and that is what shows in the
    // search result and the WhatsApp preview.
    const description = page.intro.length <= 155
      ? page.intro
      : `${page.intro.slice(0, 155).replace(/\s+\S*$/, '')}...`;
    // A real 1200x630 JPEG rendered per product by scripts/og-images.mjs at
    // build time (see that file for why WebP was never used here). Falls
    // back to the site-wide preview if a page is viewed before a build has
    // run one, e.g. `npm run dev`.
    //
    // __BUILD_ID__ (set in vite.config.js from Netlify's COMMIT_REF) is
    // appended as a cache buster. Without it, a fixed filename can serve a
    // stale preview from a browser cache or from WhatsApp's own link
    // crawler cache indefinitely: neither has any signal that the image
    // underneath changed, since /images/* is served with a 30-day
    // Cache-Control. A value that changes on every deploy forces both to
    // treat this as a new resource each time it does.
    const ogImage = `${brand.domain}/images/og/${slug}.jpg?v=${__BUILD_ID__}`;

    document.title = title;

    const setMeta = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [key, val] = selector.replace(/[[\]']/g, '').split('=');
        el.setAttribute(key.replace('meta', '').trim() || 'name', val);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:image"]', 'content', ogImage);
    setMeta('meta[property="og:image:secure_url"]', 'content', ogImage);
    setMeta('meta[property="og:image:alt"]', 'content', `${product.name} (${product.tamil}) from ${brand.name}`);
    setMeta('meta[name="twitter:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', ogImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    // The home page's FAQPage and ItemList schema is inherited from
    // index.html but those sections do not render here. Structured data that
    // describes content not on the page is a mismatch, so drop it.
    document.head
      .querySelectorAll('script[type="application/ld+json"]:not(#product-page-schema)')
      .forEach((el) => el.remove());

    // Product + Breadcrumb schema for this page only.
    const ID = 'product-page-schema';
    document.getElementById(ID)?.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = ID;
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          name: `${product.name} (${product.tamil})`,
          description: page.intro,
          image: `${brand.domain}${product.img}`,
          category: 'Palm Jaggery',
          brand: { '@type': 'Brand', name: brand.name },
          url,
          // No price: nothing on this site quotes one, and inventing a
          // number for a rich result that then contradicts what we tell a
          // customer on WhatsApp is worse than having no price at all. Add a
          // real price here and Google can show it in results.
          offers: {
            '@type': 'Offer',
            url,
            availability: 'https://schema.org/InStock',
            priceCurrency: 'INR',
            seller: { '@id': `${brand.domain}/#store` },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${brand.domain}/` },
            { '@type': 'ListItem', position: 2, name: product.name, item: url },
          ],
        },
      ],
    });
    document.head.appendChild(script);
  }, [slug, product, page]);

  if (!product || !page) return null;

  const orderMessage = `Hi ${brand.name} team, I would like to order ${product.name} (${product.tamil})`;
  const shareUrl = `${brand.domain}/${slug}/`;

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <SeasonStrip />
      <Navbar />
      <main id="main">
        <div className={`pdp tone-${product.tone}`}>
          <div className="pdp__tile">
            <NameTile p={product} sizes="(min-width: 900px) 46vw, 92vw" eager />
            <ShareButton
              url={shareUrl}
              title={product.name}
              tamil={product.tamil}
              text={product.subtitle}
              phoneDisplay={contact.phoneDisplay}
            />
          </div>

          <div className="pdp__text">
            <Crumbs trail={[[product.name]]} />
            <h1>{product.name}</h1>
            <p className="pdp__sub"><span lang="ta">{product.tamil}</span> {product.subtitle}</p>

            <a href={waLink(orderMessage)} target="_blank" rel="noopener noreferrer" className="btn btn--order">
              <WhatsAppIcon />
              <span>Order on WhatsApp</span>
            </a>
            <p className="pdp__note">Ships across India. Price confirmed on WhatsApp.</p>
            <p className="pdp__desc">{product.desc}</p>

            <ul className="pdp__tags">
              <li>{product.badge.label}</li>
              {product.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>

            <div className="pdp__aside pdp__combos">
              <h2>Also in these combos</h2>
              <ul>
                {combos.filter((c) => c.items.includes(slug)).map((c) => (
                  <li key={c.id}>
                    <a href={`/#${c.id}`}>{c.name}</a>
                    <span>{c.items.length > 2 ? c.badge : comboLine(c)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {product.recipeBlog && (
              <div className="pdp__aside">
                <h2>Cozy December Ritual</h2>
                <p>Want to brew steaming winter dry-ginger Karupatti coffee at home in 8 minutes?</p>
                <a href={product.recipeBlog} className="link">Read the Cozy Chukku Karupatti Coffee Recipe</a>
              </div>
            )}
          </div>
        </div>

        <section className="section about" aria-labelledby="about-heading">
          <div className="wrap about__grid">
            <div className="about__side">
              <h2 id="about-heading">{page.h1}</h2>
              <p>{page.intro}</p>
            </div>
            <div className="about__parts">
              {page.sections.map(([title, text]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="promises" aria-label="What we promise">
          <div className="wrap"><TrustBadges /></div>
        </section>

        <section className="section rest" aria-labelledby="rest-heading">
          <div className="wrap">
            <div className="head"><h2 id="rest-heading">Explore our other products</h2></div>
            <ProductStrip except={slug} />
          </div>
        </section>
      </main>
      <Footer onOpenPolicy={onOpenPolicy} />
      <MobileNav />
    </>
  );
}
