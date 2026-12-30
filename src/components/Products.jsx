import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import ShareButton from './ShareButton';
import NameTile from './NameTile';
import TrustBadges from './TrustBadges';
import useTapNavigate from '../hooks/useTapNavigate';
import { products, copy, waOrder, brand, contact } from '../config/site';

function ProductCard({ p }) {
  const href = `/${p.slug}/`;
  const tap = useTapNavigate(href);

  // The tile and the name stay real <a> elements for keyboard, screen reader
  // and crawler access. The card is not wrapped in a single anchor because it
  // already contains the WhatsApp order link, and nesting anchors is invalid.
  // useTapNavigate adds "tap anywhere else on the card" as a touch-only
  // enhancement on top, without breaking vertical scroll.
  return (
    <article
      className={`product tone-${p.tone}`}
      onPointerDown={tap.onPointerDown}
      onPointerUp={tap.onPointerUp}
      onPointerCancel={tap.onPointerCancel}
    >
      <div className="product__tile">
        <NameTile p={p} href={href} small sizes="(min-width: 1100px) 260px, 50vw" />
        <ShareButton
          url={`${brand.domain}${href}`}
          title={p.name}
          tamil={p.tamil}
          text={p.subtitle}
          phoneDisplay={contact.phoneDisplay}
        />
      </div>

      <div className="product__text">
        <h3><a href={href}>{p.name}</a></h3>
        <p className="product__sub">{p.subtitle}</p>
        <p className="product__desc">{p.short || p.desc}</p>
        <a href={waOrder(p.name)} target="_blank" rel="noopener noreferrer" className="btn btn--order" aria-label={`Order ${p.name} on WhatsApp`}>
          <WhatsAppIcon size={18} />
          <span>Order now</span>
        </a>
        <a href={href} className="link" aria-label={`Read about ${p.name}`}>Read more</a>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <section id="products" className="section products">
      <div className="wrap">
        <div className="head">
          <h2>{copy.productsTitle}</h2>
          <p>{copy.productsSubtitle}</p>
        </div>
        <div className="shelf">
          {products.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        <TrustBadges />
      </div>
    </section>
  );
}
