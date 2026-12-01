import React, { useEffect } from 'react';
import { brand, contact, products, waLink, waOrder } from '../config/site';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileNav from './MobileNav';
import WhatsAppIcon from './WhatsAppIcon';
import SkeletonImage from './SkeletonImage';
import ShareButton from './ShareButton';
import DiwaliBanner from './DiwaliBanner';

const BLOG_FAQS = [
  {
    q: 'Why drink Chukku Karupatti Coffee during winter and December rains?',
    a: 'Chukku Karupatti blends pure Palmyra palm jaggery with dry ginger (sukku) and cracked black pepper. In traditional Tamil kitchens, this warming infusion is brewed during cool Margazhi and December weather to chase away body chills, soothe the throat, refresh sluggish afternoons, and support natural seasonal immunity.',
  },
  {
    q: 'How do you add milk to Chukku Karupatti coffee without curdling?',
    a: 'Always simmer the crushed Chukku Karupatti in water first, turn off the flame completely, and then stir in hot boiled milk. Boiling raw milk directly with jaggery and ginger over high heat can cause the milk proteins to separate.',
  },
  {
    q: 'Can I make Chukku Karupatti coffee without milk or coffee powder?',
    a: 'Yes. Traditional Tamil Sukku Kaapi (Chukku Karupatti decoction) is naturally dairy-free and caffeine-free when brewed solely with Liha Chukku Karupatti, cardamom, tulsi leaves, and water, just like the dark amber cup in the foreground.',
  },
];

export default function ChukkuCoffeeBlog({ onOpenPolicy }) {
  const url = `${brand.domain}/chukku-karupatti-coffee/`;
  const title = 'Cozy Winter Chukku Karupatti Coffee Recipe: Immunity, Warmth & Tamil Literature';
  const description =
    'Beat winter chills with authentic Chukku Karupatti Coffee. Step-by-step black and milk recipes, classical Tamil Thirikadugam wisdom, and pure dry ginger palm jaggery.';
  const ogImage = `${brand.domain}/images/og/chukku-karupatti-coffee.jpg?v=${__BUILD_ID__}`;

  const chukkuProduct = products.find((p) => p.slug === 'chukku-karupatti') || products[2];
  const otherProducts = products.filter((p) => p.slug !== 'chukku-karupatti');

  useEffect(() => {
    document.title = `${title} | ${brand.name}`;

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
    setMeta(
      'meta[property="og:image:alt"]',
      'content',
      'Two warm glass mugs of homemade Chukku Karupatti Coffee served on a cozy wooden tray'
    );
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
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

    document.head
      .querySelectorAll('script[type="application/ld+json"]:not(#coffee-blog-schema)')
      .forEach((el) => el.remove());

    const ID = 'coffee-blog-schema';
    document.getElementById(ID)?.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = ID;
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: title,
          description,
          image: [
            `${brand.domain}/images/chukku-karupatti-coffee.webp`,
            `${brand.domain}/images/chukku-karupatti.webp`,
          ],
          url,
          datePublished: '2026-12-01',
          dateModified: '2026-12-01',
          inLanguage: ['en-IN', 'ta-IN'],
          keywords: [
            'Chukku Karupatti Coffee recipe',
            'Sukku Kaapi winter drink',
            'Karupatti immunity drink',
            'Dry ginger palm jaggery coffee',
            'Thirikadugam Tamil literature',
          ],
          author: {
            '@type': 'Organization',
            name: brand.name,
            url: `${brand.domain}/`,
          },
          publisher: {
            '@type': 'Store',
            name: brand.name,
            url: `${brand.domain}/`,
            logo: `${brand.domain}/images/logo.webp`,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': url,
          },
        },
        {
          '@type': 'Recipe',
          name: 'Cozy Winter Chukku Karupatti Coffee (Traditional Sukku Kaapi)',
          description:
            'A warming South Indian winter beverage brewed with Liha Chukku Karupatti (dry ginger and pepper palm jaggery) to break chills and refresh the body.',
          image: `${brand.domain}/images/chukku-karupatti-coffee.webp`,
          prepTime: 'PT2M',
          cookTime: 'PT6M',
          totalTime: 'PT8M',
          recipeYield: '2 servings',
          recipeCategory: 'Winter Beverage',
          recipeCuisine: 'South Indian, Tamil',
          keywords: 'Chukku Karupatti, Sukku Kaapi, Winter Immunity Drink, Palm Jaggery Coffee',
          recipeIngredient: [
            '2 tbsp crushed or grated Liha Chukku Karupatti',
            '2 cups filtered water',
            '2 lightly crushed green cardamom pods',
            '3 to 4 fresh tulsi (holy basil) leaves',
            '1/2 cup hot pre-boiled milk (optional for creamy variation)',
          ],
          recipeInstructions: [
            {
              '@type': 'HowToStep',
              name: 'Infuse the aromatics',
              text: 'Bring filtered water, crushed cardamom pods, and fresh tulsi leaves to a gentle simmer for 3 minutes until fragrant.',
            },
            {
              '@type': 'HowToStep',
              name: 'Melt the Chukku Karupatti',
              text: 'Add Liha Chukku Karupatti cubes or crumbles into the simmering decoction and stir for 2 minutes until the unrefined palm jaggery and spices dissolve completely.',
            },
            {
              '@type': 'HowToStep',
              name: 'Strain and serve black or creamy',
              text: 'Turn off the heat and strain into warm mugs for classic black Sukku Kaapi. For creamy milk Chukku coffee, let the brew cool for 30 seconds off heat before stirring in hot boiled milk.',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: BLOG_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${brand.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Stories', item: `${brand.domain}/#heritage` },
            { '@type': 'ListItem', position: 3, name: 'Chukku Karupatti Coffee', item: url },
          ],
        },
      ],
    });
    document.head.appendChild(script);
  }, [url, title, description, ogImage]);

  const chukkuOrderMsg = `Hi ${brand.name} team, I read the Cozy Chukku Karupatti Coffee recipe and would like to order Chukku Karupatti for winter!`;

  return (
    <>
      <DiwaliBanner />
      <Navbar />
      <main className="blog-page">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/#heritage">Stories</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Chukku Karupatti Coffee</span>
          </nav>

          {/* Article Header */}
          <header className="blog-header">
            <div className="blog-header-meta">
              <span className="badge-pill badge-green">☕ Cozy Winter Ritual &amp; Recipe</span>
              <span className="blog-read-time">4 min read &bull; December Edition</span>
            </div>
            <h1 className="blog-title">
              Chukku Karupatti Coffee: The Cozy Winter Drink to Beat the Chill &amp; Refresh Your Body
            </h1>
            <p className="blog-lead">
              When misty December mornings roll in and evening winds turn crisp, nothing revives the body quite like a steaming glass of dry ginger and black pepper palm jaggery coffee. Rooted in Tamil classical heritage and ready in 8 minutes.
            </p>
          </header>

          {/* User-Uploaded Cozy Homemade Coffee Hero Photography */}
          <figure className="blog-hero-media">
            <SkeletonImage
              src="/images/chukku-karupatti-coffee.webp"
              alt="Steaming clear glass mugs of black Chukku Karupatti decoction and creamy milk Karupatti coffee on a wooden tray"
              width={683}
              height={1024}
              className="blog-hero-img blog-hero-img--coffee"
              loading="eager"
              decoding="async"
            />
            <ShareButton
              url={url}
              title={title}
              tamil="சுக்கு கருப்பட்டி காபி"
              text={description}
              phoneDisplay={contact.phoneDisplay}
            />
            <figcaption className="blog-figcaption">
              Two ways to beat the December chill: classic dark Chukku Karupatti brew (front) and velvety warm milk Karupatti coffee (back).
            </figcaption>
          </figure>

          {/* Quick Key Takeaways for Readers & AI Answer Engines (GEO) */}
          <aside className="blog-geo-summary soil-card" aria-label="Quick recipe summary">
            <div className="blog-geo-title">Quick Facts: Winter Chukku Karupatti Brew</div>
            <div className="blog-geo-grid">
              <div>
                <strong>Brew Time:</strong> 8 mins (2 min prep, 6 min simmer)
              </div>
              <div>
                <strong>Key Botanicals:</strong> Palmyra nectar, Sukku (dry ginger), black pepper
              </div>
              <div>
                <strong>Best Enjoyed:</strong> Misty December mornings &amp; chilly evenings
              </div>
              <div>
                <strong>Sugar Profile:</strong> 100% unrefined Karupatti, zero white sugar
              </div>
            </div>
          </aside>

          {/* Article Prose Body */}
          <article className="blog-prose">
            <section className="blog-section">
              <h2>1. Why December Calls for a Steaming Cup of Chukku Karupatti</h2>
              <p>
                As the final month of the year settles over South India, cool rains give way to crisp <em>Margazhi</em> mornings, and evenings carry just enough chill to make you reach for warmth. Rather than relying on heavy refined sugar beverages that leave the body sluggish, traditional households return to the timeless warmth of <strong>Chukku Karupatti Coffee</strong>.
              </p>
              <p>
                Each sip marries the smoky, mineral-rich caramel of wood-fired Palmyra palm jaggery with the gentle heat of aged dry ginger (<em>chukku</em>) and cracked black pepper. It clears winter heaviness, warms chilled hands, refreshes a tired mind during busy year-end weeks, and supports natural seasonal wellness without an artificial sugar crash.
              </p>
            </section>

            {/* Tamil Literature Section */}
            <section className="blog-section">
              <h2>2. Wisdom Echoed in Classical Tamil Literature</h2>
              <p>
                Long before modern wellness blogs celebrated ginger shots, ancient Tamil poets and Siddha scholars documented the warming synergy of kitchen spices during cold months.
              </p>

              <blockquote className="blog-tamil-quote soil-card">
                <p className="quote-tamil" lang="ta">
                  &ldquo;சுக்குக்கு மிஞ்சிய மருந்துமில்லை,<br />
                  சுப்பிரமணியருக்கு மிஞ்சிய தெய்வமுமில்லை&rdquo;
                </p>
                <p className="quote-translit">
                  Sukku-kku minjiya marundhum illai &bull; Classical Tamil Proverb
                </p>
                <p className="quote-meaning">
                  Meaning: Among everyday kitchen botanicals that protect the body through cold and monsoon seasons, nothing surpasses well-dried ginger (Sukku).
                </p>
              </blockquote>

              <p>
                In the classical Tamil anthology <em>Pathinenkilkanakku</em> (பதினெண்கீழ்க்கணக்கு), the renowned ethical work <strong lang="ta">திரிகடுகம் (Thirikadugam)</strong> composed by poet <strong>Nallathanar (நல்லாதனார்)</strong> draws its very name from three traditional warming spices: <strong>Sukku (சுக்கு - Dry Ginger)</strong>, <strong>Milagu (மிளகு - Black Pepper)</strong>, and <strong>Thippili (திப்பிலி)</strong>. Just as the poem&apos;s three lines cure confusion of the mind, these three roots were prized across Tamil Sangam households for clearing congestion and balancing warmth during <em>Koothir Kalam</em> (கூதிர் காலம்) and <em>Munpani</em> (முன்பனி), the cool early-winter season described vividly in Sangam literature like <em>Nedunalvadai</em> (நெடுநல்வாடை).
              </p>
              <p>
                Folding powdered dry ginger and pepper directly into molten Palmyra nectar creates <strong lang="ta">சுக்கு கருப்பட்டி (Chukku Karupatti)</strong>: keeping that ancient three-spice warmth ready to dissolve into hot water in minutes.
              </p>
            </section>

            {/* Cozy Recipe Card */}
            <section className="blog-section" id="recipe">
              <h2>3. The Cozy Winter Recipe (Two Ways to Brew)</h2>
              <div className="blog-recipe-card soil-card">
                <div className="blog-recipe-header">
                  <span className="badge-pill badge-orange">Serves 2 Mugs &bull; 8 Minutes</span>
                  <h3 className="blog-recipe-heading">Homemade Chukku Karupatti Coffee (Sukku Kaapi)</h3>
                </div>

                <div className="blog-recipe-cols">
                  <div>
                    <h4>Ingredients</h4>
                    <ul>
                      <li><strong>2 tbsp crushed</strong> <a href="/chukku-karupatti/" className="blog-inline-link">Liha Chukku Karupatti</a> (dry ginger &amp; pepper palm jaggery)</li>
                      <li><strong>2 cups</strong> filtered water</li>
                      <li><strong>2 pods</strong> lightly crushed green cardamom</li>
                      <li><strong>3 to 4 leaves</strong> fresh tulsi (optional, great for cold evenings)</li>
                      <li><strong>1/2 cup hot boiled milk</strong> (only if making the creamy milk variation)</li>
                    </ul>
                  </div>

                  <div>
                    <h4>Step-by-Step Method</h4>
                    <ol className="blog-steps-list">
                      <li>
                        <strong>Simmer the aromatics:</strong> Bring the water, crushed cardamom, and tulsi leaves to a gentle boil for 3 minutes until aromatic.
                      </li>
                      <li>
                        <strong>Melt the Chukku Karupatti:</strong> Drop in the crushed Chukku Karupatti cubes and simmer for 2 more minutes, stirring until every crystal dissolves into a rich mahogany decoction.
                      </li>
                      <li>
                        <strong>Pour Option A (Pure Dark Brew):</strong> Strain straight into clear glass mugs and sip hot while the ginger-pepper steam clears the evening chill.
                      </li>
                      <li>
                        <strong>Pour Option B (Creamy Milk Cup):</strong> Take the brewed decoction completely <strong>off the stove</strong>, let it settle 30 seconds, then gently stir in hot pre-boiled milk. Mixing off-flame preserves silky smoothness with zero curdling.
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>

            {/* Stock Chukku Karupatti Product Spotlight inside the Blog */}
            <section className="blog-section">
              <h2>4. The Secret Ingredient: Authentic Wood-Fired Chukku Karupatti</h2>
              <div className="blog-ingredient-card soil-card">
                <div className="blog-ingredient-media">
                  <SkeletonImage
                    src={chukkuProduct.img}
                    alt={`${chukkuProduct.name} (${chukkuProduct.tamil}) bite-sized spiced palm jaggery cubes`}
                    width={900}
                    height={900}
                    className="blog-ingredient-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="blog-ingredient-body">
                  <span className="badge-pill badge-green">{chukkuProduct.badge.label}</span>
                  <h3>{chukkuProduct.name} <span lang="ta">({chukkuProduct.tamil})</span></h3>
                  <p>
                    Instead of grinding raw ginger every foggy morning, Liha&apos;s artisans fold finely milled dry ginger and black pepper straight into boiling Palmyra nectar in iron vats and set them into convenient bite-sized cubes. Just drop one or two cubes into hot water or milk.
                  </p>
                  <div className="blog-ingredient-actions">
                    <a
                      href={waLink(chukkuOrderMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp"
                    >
                      <WhatsAppIcon size={18} color="#ffffff" />
                      <span>Order Chukku Karupatti Now</span>
                    </a>
                    <a href="/chukku-karupatti/" className="btn btn-outline">
                      View Product Details &rsaquo;
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Q&A Section for Reader Clarity & GEO */}
            <section className="blog-section">
              <h2>Common Winter Brewing Questions</h2>
              <div className="blog-qa-list">
                {BLOG_FAQS.map((item, idx) => (
                  <div key={idx} className="blog-qa-item soil-card">
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Direct WhatsApp Order Callout */}
            <div className="blog-order-card soil-card">
              <div className="blog-order-header">
                <span className="blog-order-lamp" aria-hidden="true">☕</span>
                <div>
                  <h3 className="blog-order-title">Stock Your Winter &amp; New Year Pantry Direct from Source</h3>
                  <p className="blog-order-sub">
                    Order fresh winter Chukku Karupatti along with pure wood-fired Karupatti or year-end festive sweets. Packed hygienically and dispatched across India in 24 to 48 hours.
                  </p>
                </div>
              </div>

              <div className="blog-order-actions">
                <a
                  href={waLink(chukkuOrderMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon size={19} color="#ffffff" />
                  <span>Order on WhatsApp</span>
                </a>
                <a href="/#products" className="btn btn-secondary">
                  Browse Full Pantry &rsaquo;
                </a>
              </div>
            </div>

            {/* Plugs to All Other Products */}
            <section className="blog-other-products" aria-labelledby="blog-plugs-heading">
              <h2 id="blog-plugs-heading" className="blog-plugs-title">
                Pair Your Winter Brew with Pure Palm &amp; Festive Offerings
              </h2>
              <p className="blog-plugs-sub">
                Customers ordering Chukku Karupatti for December mornings also add these handcrafted essentials from our kitchen:
              </p>

              <div className="blog-plugs-grid">
                {otherProducts.map((p) => (
                  <div key={p.slug} className="blog-plug-card soil-card">
                    <a href={`/${p.slug}/`} className="blog-plug-link">
                      <SkeletonImage
                        src={p.img}
                        alt={`${p.name} (${p.tamil})`}
                        width={600}
                        height={600}
                        className="blog-plug-img"
                        fill
                        objectPosition={p.focus}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <div className="blog-plug-body">
                      <span className="blog-plug-tag">{p.subtitle}</span>
                      <a href={`/${p.slug}/`} className="blog-plug-name">
                        {p.name} <span lang="ta">({p.tamil})</span>
                      </a>
                      <div className="blog-plug-actions">
                        <a
                          href={waOrder(p.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="blog-plug-wa"
                        >
                          Order on WhatsApp
                        </a>
                        <a href={`/${p.slug}/`} className="blog-plug-read">
                          Details &rsaquo;
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>
      </main>

      <Footer onOpenPolicy={onOpenPolicy} />
      <MobileNav />
    </>
  );
}
