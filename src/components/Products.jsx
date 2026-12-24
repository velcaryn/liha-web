import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import ShareButton from './ShareButton';
import NameTile from './NameTile';
import TrustBadges from './TrustBadges';
import useTapNavigate from '../hooks/useTapNavigate';
import useSeason from '../hooks/useSeason';
import { products, copy, season, waOrder, brand, contact } from '../config/site';

export function ProductCard({ p }) {
  const href = `/${p.slug}/`;
  const tap = useTapNavigate(href);
  const { phase } = useSeason();

  // The tile and the name stay real <a> elements for keyboard, screen reader
  // and crawler access. The card is not wrapped in a single anchor because it
  // already contains the WhatsApp order link, and nesting anchors is invalid.
  // useTapNavigate adds "tap anywhere else on the card" as a touch-only
  // enhancement on top, without breaking vertical scroll.
  return (
    <article
      className="product"
      onPointerDown={tap.onPointerDown}
      onPointerUp={tap.onPointerUp}
      onPointerCancel={tap.onPointerCancel}
    >
      <div className={`product__tile tone-${p.tone}`}>
        <NameTile p={p} href={href} sizes="(min-width: 1100px) 300px, 46vw" />
        <ShareButton
          url={`${brand.domain}${href}`}
          title={p.name}
          tamil={p.tamil}
          text={p.subtitle}
          phoneDisplay={contact.phoneDisplay}
        />
      </div>

      <div className="product__head">
        <h3><a href={href}>{p.name}</a></h3>
        <p className="product__sub">{p.subtitle}</p>
        <ul className="product__tags">
          <li>{p.badge.label}</li>
          {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>

      <div className="product__body">
        <p>{p.desc}</p>
        {p.category === 'festive' && phase === 'before' && <p className="product__note">{season.sweetsNote}</p>}
        <a href={waOrder(p.name)} target="_blank" rel="noopener noreferrer" className="btn btn--order">
          <WhatsAppIcon size={18} />
          <span>Order {p.name}</span>
        </a>
        <a href={href} className="link">Read about {p.name}</a>
        {p.recipeBlog && <a href={p.recipeBlog} className="link">Cozy Winter Recipe: Chukku Karupatti Coffee</a>}
      </div>
    </article>
  );
}

export default function Products() {
  const coreProducts = products.filter((p) => p.category !== 'festive');

  return (
    <section id="products" className="section products">
      <div className="wrap weave">
        <div className="head weave__head">
          <h2>{copy.productsTitle}</h2>
          <p>{copy.productsSubtitle}</p>
          <TrustBadges />
        </div>
        {coreProducts.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
    </section>
  );
}
