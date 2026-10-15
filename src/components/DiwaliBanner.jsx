import React, { useEffect } from 'react';
import { waLink, brand } from '../config/site';

export default function DiwaliBanner() {
  const festiveOrderMsg = `Hi ${brand.name} team, Diwali Sale is LIVE! I would like to order the festive sweets (Athirasam & Munthiri Kothu).`;

  useEffect(() => {
    document.body.classList.add('has-diwali-marquee');
    return () => {
      document.body.classList.remove('has-diwali-marquee');
    };
  }, []);

  const tickerItems = [
    '💥 Diwali Sale LIVE now!! Order Now!! 🪔',
    'Handcrafted Athirasam & Kanyakumari Munthiri Kothu',
    'Pure Traditional Jaggery & Zero Preservatives',
    'Limited Festive Batches • Fresh Daily Boil',
    '💥 Diwali Sale LIVE now!! Order Now!! 🪔',
    'Fast Doorstep Dispatches Across India • Pre-Orders Closing Soon',
  ];

  return (
    <aside className="diwali-marquee-bar" aria-label="Diwali Sale Announcement">
      <a
        href={waLink(festiveOrderMsg)}
        target="_blank"
        rel="noopener noreferrer"
        className="diwali-marquee-link"
        title="Chat on WhatsApp to order Diwali sweets"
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
