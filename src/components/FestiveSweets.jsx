import React from 'react';
import { products, copy, season, waLink, brand } from '../config/site';
import { ProductCard } from './Products';
import { Cutout } from './NameTile';
import WhatsAppIcon from './WhatsAppIcon';
import useSeason from '../hooks/useSeason';

/** The countdown. Real, in minutes, and gone once the season is over. */
function Countdown() {
  const now = useSeason();
  if (now.phase === 'over') return null;

  const arrived = now.phase === 'arrived';
  const bookMsg = `Hi ${brand.shortName} team, I want to book a ${arrived ? 'Welcome 2027 festive batch' : 'Year-End festive batch before 2027'}!`;
  const units = [['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Mins']];

  return (
    <div className="count" data-nosnippet="">
      <h3>{arrived ? season.arrived : season.title}</h3>
      {now.phase === 'before' && (
        <>
          <div role="timer" aria-label="Countdown to New Year 2027">
            <dl>
              {units.map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{String(now[key]).padStart(2, '0')}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p>{season.note}</p>
        </>
      )}
      <a href={waLink(bookMsg)} target="_blank" rel="noopener noreferrer" className="link">Book a Welcome 2027 batch</a>
    </div>
  );
}

export default function FestiveSweets() {
  const festiveProducts = products.filter((p) => p.category === 'festive');
  const comboMsg = `Hi ${brand.name} team, I would like to order the Festive & Heritage Sweets Hamper (Athirasam & Munthiri Kothu) for December / New Year 2027.`;

  return (
    <section id="festive-sweets" className="section festive on-dark" aria-labelledby="festive-sweets-heading">
      <div className="wrap">
        <div className="festive__top">
          <div className="head">
            <h2 id="festive-sweets-heading">{copy.festiveTitle}</h2>
            <p className="festive__tamil" lang="ta">{copy.festiveTamil}</p>
            <p>{copy.festiveSubtitle}</p>
          </div>
          <Countdown />
        </div>

        <div className="festive__goods">
          <article className="hamper">
            <div className="hamper__photo">
              <Cutout
                slug="diwali-collage"
                fallback="/images/diwali-collage.webp"
                alt="Festive and Heritage Tamil Sweets Hamper featuring Athirasam and Munthiri Kothu"
                sizes="(min-width: 1100px) 600px, 88vw"
              />
            </div>
            <div className="hamper__text">
              <h3>Share Heritage Sweetness Before 2027 Begins</h3>
              <p className="hamper__edition">Year-End Gift Hamper, {copy.festiveEyebrow}</p>
              <p>
                Pair golden melt-in-mouth <strong>Athirasam</strong> with crispy Kanyakumari <strong>Munthiri Kothu</strong>. Hand-packed fresh weekly with zero white sugar and zero preservatives.
              </p>
              <p>
                <strong>December Batch:</strong> Home-made with love &amp; purity. Dispatched within 24 to 48 hours for family celebrations and New Year gatherings across India.
              </p>
              <div className="hamper__actions">
                <a href={waLink(comboMsg)} target="_blank" rel="noopener noreferrer" className="btn btn--order">
                  <WhatsAppIcon size={18} />
                  <span>Order Festive Gift Combo</span>
                </a>
                <a href="/diwali-sweets-karupatti/" className="link">Read Heritage Sweets Story</a>
              </div>
            </div>
          </article>

          {festiveProducts.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}
