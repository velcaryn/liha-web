import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import SkeletonImage from './SkeletonImage';
import ShareButton from './ShareButton';
import useTapNavigate from '../hooks/useTapNavigate';
import { products, copy, waOrder, brand, contact } from '../config/site';



export function ProductCard({ p }) {
  const href = `/${p.slug}/`;
  const tap = useTapNavigate(href);
  const isFestive = p.category === 'festive' || p.badge?.className === 'badge-diwali';

  return (
    <div
      className={`soil-card product-card ${p.grid} ${isFestive ? 'product-card--diwali' : ''}`}
      onPointerDown={tap.onPointerDown}
      onPointerUp={tap.onPointerUp}
      onPointerCancel={tap.onPointerCancel}
    >
      {/* Top Festive Ribbon above image so photo remains 100% visible and unmasked */}
      {isFestive && (
        <div className="diwali-card-ribbon">
          <span className="diwali-ribbon-sparkle" aria-hidden="true">✨</span>
          <span className="diwali-ribbon-text">{p.badge?.label || 'Festive & Heritage Special'}</span>
          <span className="diwali-ribbon-lamp" aria-hidden="true">🎄</span>
        </div>
      )}

      {/* Image and title stay real <a> elements for keyboard, screen
          reader and crawler access. The card is not wrapped in a single
          anchor because it already contains the WhatsApp order link, and
          nesting anchors is invalid. useTapNavigate above adds "tap
          anywhere else on the card" as a touch-only enhancement on top,
          without breaking vertical scroll (see that file for how). */}
      <a href={href} className="product-img-wrap product-img-link">
        <SkeletonImage
          src={p.img}
          alt={`${p.name} (${p.tamil})`}
          width={900}
          height={900}
          className="product-img"
          fill
          objectPosition={p.focus}
          data-focus-slug={p.slug}
          loading="lazy"
          decoding="async"
        />
        {!isFestive && (
          <div className="product-badge-pos">
            <span className={`badge-pill ${p.badge.className}`}>{p.badge.label}</span>
          </div>
        )}
      </a>

      <ShareButton
        url={`${brand.domain}${href}`}
        title={p.name}
        tamil={p.tamil}
        text={p.subtitle}
        phoneDisplay={contact.phoneDisplay}
      />

      <div className="product-body">
        <h3 className="product-name">
          <a href={href} className="product-name-link">
            {p.name} <span className="product-tamil" lang="ta">({p.tamil})</span>
          </a>
        </h3>
        <div className="product-subtitle">{p.subtitle}</div>
        <p className="product-desc">{p.desc}</p>

        {/* Space-efficient compact highlights */}
        <div className="product-highlights">
          {p.tags.map((tag, i) => (
            <span key={i} className="product-highlight-item">
              <span className="highlight-dot" aria-hidden="true">•</span>
              {tag}
            </span>
          ))}
        </div>

        {isFestive && (
          <div className="product-diwali-fomo">
            <span className="diwali-fomo-fire" aria-hidden="true">🎁</span>
            <span>Christmas &amp; New Year Batch &bull; Pure Traditional Jaggery</span>
          </div>
        )}

        <a
          href={waOrder(p.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp product-order-btn"
        >
          <WhatsAppIcon size={17} color="#ffffff" />
          <span>Order {p.name}</span>
        </a>

        {/* Internal link to the product's own page (plus seasonal recipe if linked). */}
        <a href={href} className="product-learn-more">
          Read about {p.name} &rsaquo;
        </a>
        {p.recipeBlog && (
          <a href={p.recipeBlog} className="product-recipe-link">
            ☕ Cozy Winter Recipe: Chukku Karupatti Coffee &rsaquo;
          </a>
        )}
      </div>
    </div>
  );
}

export default function Products() {
  const coreProducts = products.filter((p) => p.category !== 'festive');

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="products-header">
          <span className="badge-pill badge-cream">{copy.productsEyebrow}</span>
          <h2 className="products-title">{copy.productsTitle}</h2>
          <p className="products-subtitle">{copy.productsSubtitle}</p>
        </div>

        <div className="products-grid">
          {coreProducts.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </div>

      <style>{`
        .products-section {
          padding: 3rem 0;
          background: var(--bg-surface);
        }
        .products-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 2rem;
        }
        .products-title {
          font-size: clamp(1.7rem, 4vw, 2.7rem);
          margin-top: 0.6rem;
          margin-bottom: 0.6rem;
        }
        .products-subtitle {
          color: var(--text-variant);
          font-size: clamp(0.92rem, 2vw, 1.05rem);
          line-height: 1.55;
        }

        /* Mobile: stacked cards */
        .products-grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .product-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: var(--bg-container-lowest);
          position: relative;
          /* Vertical page scroll must win over the tap-navigate gesture
             below: this only intercepts a genuine tap, not a scroll drag,
             but the browser still needs pan-y allowed on the element the
             pointer events are attached to. */
          touch-action: pan-y;
        }
        .product-img-wrap {
          position: relative;
          height: 190px;
          overflow: hidden;
        }
        .product-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .product-badge-pos {
          position: absolute;
          top: 0.65rem;
          left: 0.65rem;
          z-index: 2;
        }
        .product-body {
          padding: 1.15rem 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .product-name {
          font-size: 1.2rem;
          margin-bottom: 0.1rem;
          line-height: 1.2;
        }
        .product-tamil {
          font-size: 0.85rem;
          color: var(--secondary);
          font-weight: 600;
        }
        .product-subtitle {
          font-size: 0.82rem;
          color: var(--text-muted);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .product-desc {
          color: var(--text-variant);
          font-size: 0.88rem;
          line-height: 1.5;
          margin-bottom: 0.75rem;
        }

        /* Space-Efficient Compact Highlights */
        .product-highlights {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.2rem 0.65rem;
          margin-bottom: 1rem;
        }
        .product-highlight-item {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-variant);
          line-height: 1.3;
        }
        .highlight-dot {
          color: var(--secondary);
          font-weight: 900;
          font-size: 0.9rem;
        }

        .product-order-btn {
          width: 100%;
          justify-content: center;
          margin-top: auto;
          font-size: 0.9rem;
          min-height: 44px;
          padding: 0.65rem 1.2rem;
          gap: 0.45rem;
        }

        @media (hover: hover) and (pointer: fine) {
          .product-card:hover .product-img {
            transform: scale(1.04);
          }
        }

        /* Tablet & desktop: 2x2 bento grid */
        @media (min-width: 768px) {
          .products-section { padding: 5rem 0; }
          .products-grid {
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            gap: 2rem;
          }
          .product-card--wide {
            grid-column: span 7;
          }
          .product-card--narrow {
            grid-column: span 5;
          }
          /* Fifth card in the bento: spans the full row and lays the image
             beside the copy instead of above it, so it reads as a featured
             close rather than an oversized narrow card. The image wrapper
             keeps an explicit height because SkeletonImage runs in fill
             mode here: height auto collapses it and the photo vanishes. */
          .product-card--full {
            grid-column: span 12;
            flex-direction: row;
          }
          .product-card--full .product-img-wrap {
            width: 42%;
            height: 320px;
            flex-shrink: 0;
          }
          .product-card--full .product-body {
            flex: 1;
            justify-content: center;
          }
          .product-img-wrap { height: 250px; }
          .product-body { padding: 1.75rem 2rem; }
          .product-name { font-size: 1.45rem; }
          .product-desc { font-size: 0.92rem; margin-bottom: 1rem; }
          .product-highlights { margin-bottom: 1.25rem; gap: 0.3rem 0.85rem; }
          .product-highlight-item { font-size: 0.82rem; }
        }
      `}</style>
    </section>
  );
}
