import React, { useEffect } from 'react';
import { brand, contact, waLink } from '../config/site';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileNav from './MobileNav';
import WhatsAppIcon from './WhatsAppIcon';
import SkeletonImage from './SkeletonImage';
import ShareButton from './ShareButton';
import DiwaliBanner from './DiwaliBanner';

export default function DiwaliBlog({ onOpenPolicy }) {
  const url = `${brand.domain}/diwali-sweets-karupatti/`;
  const title = "Traditional Tamil Festive Sweets: Heritage Athirasam & Kanyakumari Munthiri Kothu";
  const description = "Discover the heirloom art of Tamil festive sweets crafted with pure traditional jaggery. Handcrafted Athirasam and Kanyakumari Munthiri Kothu with zero white sugar.";
  const ogImage = `${brand.domain}/images/og/diwali-sweets-karupatti.jpg?v=${__BUILD_ID__}`;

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
    setMeta('meta[property="og:image:alt"]', 'content', "Pure Karupatti Diwali Sweets - Athirasam and Munthiri Kothu");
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

    // Clean up home schema and attach Article schema
    document.head
      .querySelectorAll('script[type="application/ld+json"]:not(#article-page-schema)')
      .forEach((el) => el.remove());

    const ID = 'article-page-schema';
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
          image: ogImage,
          url,
          inLanguage: 'en-IN',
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
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${brand.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Stories', item: `${brand.domain}/#heritage` },
            { '@type': 'ListItem', position: 3, name: 'Diwali Heritage Sweets', item: url },
          ],
        },
      ],
    });
    document.head.appendChild(script);
  }, [url, title, description, ogImage]);

  const festiveOrderMsg = `Hi ${brand.name} team, I read your heritage sweets story and would like to order Athirasam & Munthiri Kothu!`;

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
            <a href="/#festive-sweets">Festive Sweets</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Tamil Heritage Sweets</span>
          </nav>

          {/* Article Header */}
          <header className="blog-header">
            <div className="blog-header-meta">
              <span className="badge-pill badge-diwali">Festive &amp; Heritage Story</span>
              <span className="blog-read-time">5 min read</span>
            </div>
            <h1 className="blog-title">
              Traditional Tamil Festive Sweets: Handcrafted Athirasam, Kanyakumari Heritage &amp; Pure Unrefined Jaggery
            </h1>
            <p className="blog-lead">
              Long before industrial white sugar and artificial food colours took over festival kitchens, Tamil festive mornings smelled of roasting pulses, dry ginger, and molten traditional jaggery bubbling in wide iron pans.
            </p>
          </header>

          {/* Hero Banner Image */}
          <div className="blog-hero-media">
            <SkeletonImage
              src="/images/diwali-collage.webp"
              alt="Artisanal Tamil festive sweets platter with Athirasam and Munthiri Kothu"
              width={1024}
              height={1024}
              className="blog-hero-img"
              loading="eager"
              decoding="async"
            />
            <ShareButton
              url={url}
              title={title}
              tamil="பாரம்பரிய இனிப்புகள்"
              text={description}
              phoneDisplay={contact.phoneDisplay}
            />
          </div>

          {/* Article Prose Body */}
          <article className="blog-prose">
            <section className="blog-section">
              <h2>The Forgotten Morning of a Traditional Tamil Deepavali</h2>
              <p>
                In Tamil homes across Thanjavur, Madurai, Tirunelveli and Kanyakumari, Deepavali has always been deeply rooted in the soil. The festival begins hours before sunrise with the ceremonial oil bath (Ganga Snanam), followed immediately by the warming spicy Deepavali Leghyam prepared with dry ginger, black pepper, and dark palm jaggery.
              </p>
              <p>
                The first bite on the festive brass plate was never a confection loaded with chemically bleached refined sugar or synthetic essences. It was a piece of handcrafted Athirasam or a cluster of Munthiri Kothu, sweetened entirely with pure unrefined traditional jaggery.
              </p>
            </section>

            <section className="blog-section">
              <h2>Athirasam: The Ancient Art of Aged Rice &amp; Pure Jaggery Caramel</h2>
              <p>
                Athirasam is among the oldest recorded sweets in Tamil literature, mentioned in historic temple inscriptions from the Chola dynasty. Making an authentic Athirasam is an exercise in culinary mindfulness:
              </p>
              <ul>
                <li>
                  <strong>Raw Rice Soaking and Pounding:</strong> Traditional short-grain raw rice is washed and soaked for just twenty minutes, then sieved and hand-pounded while the flour still retains a precise degree of moisture.
                </li>
                <li>
                  <strong>The Uruttu Padham Boiling:</strong> Pure traditional jaggery is melted over firewood, filtered through clean cloth to remove any natural fibers, and boiled until a drop poured in cold water rolls into a soft pliable ball.
                </li>
                <li>
                  <strong>The Resting Period:</strong> The molten syrup is folded into the rice flour alongside ground cardamom and chukku. The dough is not fried immediately; it is sealed in earthen pots to ferment naturally for two to three days. This enzymatic breakdown gives Athirasam its signature tender texture and faint tang that balances the deep jaggery caramel.
                </li>
              </ul>
            </section>

            <section className="blog-section">
              <h2>Munthiri Kothu: The Heirloom Treasure of Kanyakumari</h2>
              <p>
                Travel south toward the tip of the subcontinent where the Western Ghats kiss the sea, and Diwali brings forth a legendary delicacy: Munthiri Kothu. Originating in Kanyakumari and southern Tirunelveli, this unique sweet celebrates the agricultural wealth of dry-land pulses and coastal coconut groves.
              </p>
              <p>
                Whole green gram (moong) is slow-roasted in earthen pots until it releases an intoxicating nutty aroma, then ground coarsely. Freshly grated coconut is toasted golden, and spiced with ginger and cardamom. Everything is bound in piping-hot pure jaggery syrup and rolled swiftly into marble-sized spheres, arranged like little clusters of grapes.
              </p>
              <p>
                The clusters are then dipped into a delicate rice-flour and turmeric batter and fried briefly in pure oil. The result is a sweet like no other: a crisp, golden protective shell enclosing an earthy, nutty, melt-in-the-mouth heart of roasted moong and wholesome jaggery. Because every ingredient is thoroughly roasted and bound in dense unrefined sugar, Munthiri Kothu naturally stays fresh and crisp for up to a month without refrigeration or artificial additives.
              </p>
            </section>

            <section className="blog-section">
              <h2>Why Pure Traditional Sweeteners Beat Industrial White Sugar This Festive Season</h2>
              <p>
                Industrial white sugar is a chemically stripped substance, bleached with sulfur dioxide and devoid of all nutrients. When consumed in festive quantities, it produces aggressive blood sugar spikes followed by fatigue.
              </p>
              <p>
                Pure traditional unrefined sweeteners are fundamentally different:
              </p>
              <ul>
                <li>
                  <strong>Unrefined &amp; Unbleached:</strong> Handcrafted using time-tested boiling methods without sulfur, bone charcoal, or chemical clarifiers.
                </li>
                <li>
                  <strong>Naturally Rich in Minerals:</strong> Retains iron, potassium, magnesium, calcium, and complex organic plant compounds.
                </li>
                <li>
                  <strong>Wholesome Festive Indulgence:</strong> Delivers authentic satisfying flavour and sustained energy rather than a harsh industrial sugar crash.
                </li>
              </ul>
            </section>

            {/* Interactive WhatsApp Order Callout */}
            <div className="blog-order-card soil-card">
              <div className="blog-order-header">
                <span className="blog-order-lamp" aria-hidden="true">🎁</span>
                <div>
                  <h3 className="blog-order-title">Order Fresh Heritage Sweets for December &amp; New Year 2027</h3>
                  <p className="blog-order-sub">
                    Fresh kitchen batches prepared in limited pans with pure traditional jaggery. Packed hygienically and shipped directly to your doorstep across India.
                  </p>
                </div>
              </div>

              <div className="blog-order-actions">
                <a
                  href={waLink(festiveOrderMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon size={19} color="#ffffff" />
                  <span>Order Festive Sweets on WhatsApp</span>
                </a>
                <a href="/#festive-sweets" className="btn btn-secondary">
                  View Festive Sweets &rsaquo;
                </a>
                <a href="/chukku-karupatti-coffee/" className="diwali-story-link">
                  ☕ Read: Cozy Winter Chukku Coffee Recipe &rsaquo;
                </a>
              </div>
            </div>
          </article>
        </div>
      </main>

      <Footer onOpenPolicy={onOpenPolicy} />
      <MobileNav />
    </>
  );
}
