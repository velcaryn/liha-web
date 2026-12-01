import React from 'react';
import { products, copy, waLink, brand } from '../config/site';
import { ProductCard } from './Products';
import WhatsAppIcon from './WhatsAppIcon';
import SkeletonImage from './SkeletonImage';

export default function FestiveSweets() {
  const festiveProducts = products.filter((p) => p.category === 'festive');
  const comboMsg = `Hi ${brand.name} team, I would like to order the Festive & Heritage Sweets Hamper (Athirasam & Munthiri Kothu) for December / New Year 2027.`;

  return (
    <section id="festive-sweets" className="festive-sweets-section" aria-labelledby="festive-sweets-heading">
      {/* Subtle Seasonal Twinkle Accents */}
      <div className="festive-backdrop-stars" aria-hidden="true">
        <span className="festive-twinkle t-1">✨</span>
        <span className="festive-twinkle t-2">🎄</span>
        <span className="festive-twinkle t-3">🎆</span>
      </div>

      <div className="container festive-container">
        <div className="festive-section-header">
          <span className="badge-pill badge-diwali">{copy.festiveEyebrow}</span>
          <h2 id="festive-sweets-heading" className="festive-section-title">
            {copy.festiveTitle}
          </h2>
          <p className="festive-section-tamil" lang="ta">
            {copy.festiveTamil}
          </p>
          <p className="festive-section-subtitle">
            {copy.festiveSubtitle}
          </p>
        </div>

        {/* Festive Gifting Hamper Spotlight */}
        <div className="soil-card festive-hamper-card">
          <div className="festive-hamper-grid">
            <div className="festive-hamper-media">
              <SkeletonImage
                src="/images/diwali-collage.webp"
                alt="Festive and Heritage Tamil Sweets Hamper featuring Athirasam and Munthiri Kothu"
                width={1024}
                height={1024}
                className="festive-hamper-img"
                loading="lazy"
                decoding="async"
              />
              <div className="festive-hamper-badge">
                <span className="badge-pill badge-diwali">Year-End Gift Hamper</span>
              </div>
            </div>

            <div className="festive-hamper-body">
              <div className="diwali-header-chip">
                <span aria-hidden="true">🎁</span>
                <span>Christmas &amp; New Year 2027 Edition</span>
              </div>
              <h3 className="festive-hamper-title">
                Share Heritage Sweetness Before 2027 Begins
              </h3>
              <p className="festive-hamper-desc">
                Pair golden melt-in-mouth <strong>Athirasam</strong> with crispy Kanyakumari <strong>Munthiri Kothu</strong>. Hand-packed fresh weekly with zero white sugar and zero preservatives.
              </p>

              <div className="diwali-batch-urgency">
                <div className="diwali-batch-meta">
                  <span className="diwali-batch-name">
                    <strong>December Batch:</strong> Home-made with love &amp; purity
                  </span>
                  <span className="diwali-batch-percent glowing-percent">
                    Holiday Gifting Open ✨
                  </span>
                </div>
                <div className="diwali-progress-bar glowing-progress" role="progressbar" aria-valuenow={78} aria-valuemin={0} aria-valuemax={100}>
                  <div className="diwali-progress-fill" style={{ width: '78%' }}>
                    <span className="progress-shimmer" aria-hidden="true"></span>
                    <span className="progress-sparkle" aria-hidden="true">✨</span>
                  </div>
                </div>
                <p className="diwali-batch-hint">
                  Dispatched within 24 to 48 hours for family celebrations and New Year gatherings across India.
                </p>
              </div>

              <div className="diwali-cta-group">
                <a
                  href={waLink(comboMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp diwali-primary-btn"
                >
                  <WhatsAppIcon size={18} color="#ffffff" />
                  <span>Order Festive Gift Combo</span>
                </a>
                <a href="/diwali-sweets-karupatti/" className="diwali-story-link">
                  <span>Read Heritage Sweets Story</span>
                  <span aria-hidden="true">&rsaquo;</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated 2-Card Showcase for Athirasam & Munthiri Kothu */}
        <div className="festive-sweets-grid">
          {festiveProducts.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
