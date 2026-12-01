import React, { useEffect } from 'react';
import { waLink, brand } from '../config/site';

export default function DiwaliBanner() {
  const seasonalOrderMsg = `Hi ${brand.name} team, I saw the Year-End Sale! I would like to order Karupatti, Chukku Karupatti, and Festive Sweets.`;

  useEffect(() => {
    document.body.classList.add('has-diwali-marquee');
    return () => {
      document.body.classList.remove('has-diwali-marquee');
    };
  }, []);

  const tickerItems = [
    '✨ Year-End Sale LIVE now!! Order Fresh December Batches 🎄',
    'Cozy Winter Ritual: Immunity-Warming Chukku Karupatti Coffee',
    'Christmas & New Year 2027 Gifting: Athirasam & Kanyakumari Munthiri Kothu',
    '100% Pure Palmyra Nectar & Traditional Jaggery • Zero Refined Sugar',
    '🎆 Welcome 2027 Pure & Sweet • Express Dispatch Across India',
  ];

  return (
    <aside className="diwali-marquee-bar" aria-label="Year-End Sale Announcement">
      <a
        href={waLink(seasonalOrderMsg)}
        target="_blank"
        rel="noopener noreferrer"
        className="diwali-marquee-link"
        title="Chat on WhatsApp to order December Year-End batches"
      >
        <div className="diwali-marquee-track" aria-hidden="true">
          {/* Repeated items for seamless infinite slow moving marquee */}
          <div className="diwali-marquee-group">
            {tickerItems.map((text, idx) => (
              <span key={`a-${idx}`} className="diwali-marquee-item">
                <span>{text}</span>
                <span className="diwali-marquee-bullet">&bull;</span>
              </span>
            ))}
          </div>
          <div className="diwali-marquee-group" aria-hidden="true">
            {tickerItems.map((text, idx) => (
              <span key={`b-${idx}`} className="diwali-marquee-item">
                <span>{text}</span>
                <span className="diwali-marquee-bullet">&bull;</span>
              </span>
            ))}
          </div>
        </div>
      </a>
    </aside>
  );
}
