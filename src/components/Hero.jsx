import React from 'react';
import { brand, copy, products, waLink } from '../config/site';
import WhatsAppIcon from './WhatsAppIcon';
import { Cutout, wordEm } from './NameTile';

export default function Hero() {
  const lead = products[0];

  return (
    <section className="hero on-dark" style={{ '--em': wordEm(lead) }}>
      <div className="wrap hero__stage">
        <p className="hero__name" lang="ta">{lead.tamil}</p>

        <Cutout
          slug={lead.slug}
          fallback={lead.img}
          alt={`${lead.name}, ${lead.subtitle}`}
          sizes="(min-width: 900px) 46vw, 92vw"
          className="hero__bowl"
          eager
        />

        <div className="hero__copy">
          <h1>{copy.heroTitle}</h1>
          <p className="hero__tamil" lang="ta">{copy.heroTamil}</p>
          <div className="hero__actions">
            <a
              href={waLink(`Hi ${brand.shortName} team, I would like to order from the Year-End Sale (Karupatti & Festive Sweets)`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--order"
            >
              <WhatsAppIcon />
              <span>Order on WhatsApp Now</span>
            </a>
            <a href="#festive-sweets" className="btn btn--line">Explore Festive Sweets</a>
          </div>
          <p className="hero__desc">{copy.heroDesc}</p>
        </div>
      </div>

      <div className="wrap hero__foot">
        <ul>
          {copy.heroFacts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
        <a href="/chukku-karupatti-coffee/" className="link">Winter Read: Cozy Chukku Karupatti Coffee Recipe</a>
      </div>
    </section>
  );
}
