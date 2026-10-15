import React from 'react';
import { waLink, brand } from '../config/site';
import WhatsAppIcon from './WhatsAppIcon';
import SkeletonImage from './SkeletonImage';

export default function DiwaliShowcase() {
  const festiveOrderMsg = `Hi ${brand.name} team, I would like to order the Diwali Special Sweets (Athirasam & Munthiri Kothu)`;

  return (
    <section id="diwali-specials" className="diwali-showcase-section">
      <div className="container">
        <div className="diwali-showcase-card soil-card">
          <div className="diwali-showcase-grid">
            {/* Visual media with the Diwali collage */}
            <div className="diwali-showcase-media">
              <div className="diwali-media-frame">
                <SkeletonImage
                  src="/images/diwali-collage.webp"
                  alt="Liha Diwali Special Traditional Sweets Collection"
                  width={1024}
                  height={1024}
                  className="diwali-showcase-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="diwali-media-badge">
                  <span className="badge-pill badge-diwali">Festive Limited Edition</span>
                </div>
              </div>
            </div>

            {/* Content & Storytelling */}
            <div className="diwali-showcase-body">
              <div className="diwali-header-chip">
                <span className="diwali-lamp-icon" aria-hidden="true">🪔</span>
                <span>தீபாவளி திருநாள் சிறப்பு</span>
              </div>

              <h2 className="diwali-showcase-title">
                Diwali Special: Traditional Festive Sweets
              </h2>

              {/* Urgency and FOMO progress meter */}
              <div className="diwali-batch-urgency">
                <div className="diwali-batch-meta">
                  <span className="diwali-batch-name">
                    <strong>Batch 1:</strong> Home made with love and purity
                  </span>
                  <span className="diwali-batch-percent glowing-percent">
                    85% Pre-Order Done ✨
                  </span>
                </div>
                <div className="diwali-progress-bar glowing-progress" role="progressbar" aria-valuenow={85} aria-valuemin={0} aria-valuemax={100}>
                  <div className="diwali-progress-fill" style={{ width: '85%' }}>
                    <span className="progress-shimmer" aria-hidden="true"></span>
                    <span className="progress-sparkle" aria-hidden="true">✨</span>
                  </div>
                </div>
                <p className="diwali-batch-hint">
                  Dispatches closing soon to ensure fresh doorstep delivery for Diwali week.
                </p>
              </div>

              {/* Two festive specials spotlight */}
              <div className="diwali-items-strip">
                <a href="/athirasam/" className="diwali-item-pill">
                  <span className="diwali-pill-bullet" aria-hidden="true">&bull;</span>
                  <span className="diwali-pill-name">Athirasam</span>
                  <span className="diwali-pill-sub">(அதிரசம்)</span>
                </a>
                <a href="/munthiri-kothu/" className="diwali-item-pill">
                  <span className="diwali-pill-bullet" aria-hidden="true">&bull;</span>
                  <span className="diwali-pill-name">Munthiri Kothu</span>
                  <span className="diwali-pill-sub">(Kanyakumari Special)</span>
                </a>
              </div>

              {/* Action Buttons */}
              <div className="diwali-cta-group">
                <a
                  href={waLink(festiveOrderMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp diwali-primary-btn"
                >
                  <WhatsAppIcon size={18} color="#ffffff" />
                  <span>Pre-Order Diwali Sweets</span>
                </a>

                <a href="/diwali-sweets-karupatti/" className="diwali-story-link">
                  <span>Read our Diwali Heritage Story</span>
                  <span aria-hidden="true">&rsaquo;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
