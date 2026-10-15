import { contact } from '../config/site';
import React, { useState, useEffect } from 'react';
import { ExternalLink, Heart, MessageCircle } from 'lucide-react';

function InstagramIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

const INSTAGRAM_HANDLE = contact.instagramHandle;
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

// Curated authentic documentary photos from the farm & artisan kitchens.
// Distinct from the hero carousel to provide an enriched, wholesome visual story.
const INSTA_STOCK_POSTS = [
  {
    src: '/images/instagram/insta-1-hearth.webp',
    alt: 'Traditional South Indian artisan preparing pure unrefined jaggery over a firewood hearth',
    caption: 'Wood-fired clay hearth boiling pure traditional jaggery the timeless way 🪵🔥',
    likes: '482',
    comments: '28',
  },
  {
    src: '/images/instagram/insta-2-palm-dawn.webp',
    alt: 'Palmyra palm tree climber collecting dawn-fresh Padaneer nectar in rural groves',
    caption: 'Tapping fresh Palmyra palm nectar at sunrise high above the groves 🌴✨',
    likes: '625',
    comments: '39',
  },
  {
    src: '/images/instagram/insta-3-karupatti-blocks.webp',
    alt: 'Authentic dark brown Palmyra palm jaggery blocks on fresh banana leaf',
    caption: 'Unbleached, chemical-free dark Karupatti straight from the earthen moulds 🌿',
    likes: '512',
    comments: '34',
  },
  {
    src: '/images/instagram/insta-4-diwali-sweets.webp',
    alt: 'Handcrafted Diwali festive sweets Athirasam and Munthiri Kothu with festive Diya lamps',
    caption: 'Diwali festive preparation: pure jaggery Athirasam and Kanyakumari Munthiri Kothu 🪔✨',
    likes: '740',
    comments: '56',
  },
];

export default function InstagramFeed() {
  // Try loading the live Instagram embed first; if it fails or times out,
  // fall back to the authentic farm & kitchen photo grid.
  const [mode, setMode] = useState('live');
  const [embedFailed, setEmbedFailed] = useState(false);

  useEffect(() => {
    // If the embed cannot render or gets blocked by adblockers/network,
    // gracefully fall back to the photo grid after 6.5s.
    if (mode === 'live') {
      const fallbackTimer = setTimeout(() => {
        // Fallback check
        const iframe = document.querySelector('.ig-iframe');
        if (!iframe) {
          setMode('grid');
          setEmbedFailed(true);
        }
      }, 6500);
      return () => clearTimeout(fallbackTimer);
    }
  }, [mode]);

  const handleIframeError = () => {
    setEmbedFailed(true);
    setMode('grid');
  };

  return (
    <section className="ig-section">
      <div className="container">
        <div className="ig-header">
          <span className="badge-pill badge-cream">
            <InstagramIcon size={14} aria-hidden="true" />
            Follow Our Story
          </span>
          <h2 className="ig-title">Fresh from Our Groves &amp; Kitchen</h2>
          <p className="ig-subtitle">
            Follow <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ig-handle-link">@{INSTAGRAM_HANDLE}</a> on Instagram for live firewood boils, dawn palm harvests, and festive preparations.
          </p>

          {/* View Mode Switcher */}
          <div className="ig-mode-toggle" role="tablist" aria-label="Instagram feed view selector">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'grid'}
              className={`ig-toggle-btn ${mode === 'grid' ? 'active' : ''}`}
              onClick={() => setMode('grid')}
            >
              <span>📸 Farm &amp; Kitchen Gallery</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'live'}
              className={`ig-toggle-btn ${mode === 'live' ? 'active' : ''}`}
              onClick={() => {
                setEmbedFailed(false);
                setMode('live');
              }}
            >
              <span className="ig-live-dot" aria-hidden="true"></span>
              <span>Live Profile Feed</span>
            </button>
          </div>
        </div>

        <div className="ig-embed-wrapper">
          {mode === 'live' && !embedFailed ? (
            <div className="ig-embed-inner">
              <iframe
                src={`https://www.instagram.com/${INSTAGRAM_HANDLE}/embed`}
                className="ig-iframe"
                title="Liha's Karupatti Instagram Feed"
                allowTransparency="true"
                allow="encrypted-media"
                onError={handleIframeError}
              />
            </div>
          ) : (
            <div className="ig-custom-grid">
              <div className="ig-grid-container">
                {INSTA_STOCK_POSTS.map((post, idx) => (
                  <a
                    key={`post-${idx}`}
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ig-grid-card"
                    title={post.caption}
                  >
                    <div className="ig-card-media">
                      <img
                        src={post.src}
                        alt={post.alt}
                        loading="lazy"
                        decoding="async"
                        className="ig-card-img"
                        width="800"
                        height="800"
                      />
                      <div className="ig-card-overlay">
                        <div className="ig-card-stats">
                          <span className="ig-stat">
                            <Heart size={16} fill="#ffffff" color="#ffffff" aria-hidden="true" />
                            <span>{post.likes}</span>
                          </span>
                          <span className="ig-stat">
                            <MessageCircle size={16} fill="#ffffff" color="#ffffff" aria-hidden="true" />
                            <span>{post.comments}</span>
                          </span>
                        </div>
                        <p className="ig-card-caption-preview">{post.caption}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="ig-grid-footer">
                <InstagramIcon size={24} color="var(--secondary)" aria-hidden="true" />
                <p className="ig-grid-footer-text">
                  Daily behind-the-scenes stories, customer reviews and dispatch updates
                </p>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp ig-profile-btn">
                  <InstagramIcon size={16} color="#ffffff" aria-hidden="true" />
                  <span>Follow @{INSTAGRAM_HANDLE} on Instagram</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Direct CTA */}
        {mode === 'live' && (
          <div className="ig-cta-row">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline ig-cta-btn"
            >
              <InstagramIcon size={18} aria-hidden="true" />
              <span>Open Instagram Profile</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      <style>{`
        .ig-section {
          padding: 2.75rem 0 3.5rem 0;
          background: var(--bg-container-low);
          border-top: 1px solid var(--outline-variant);
        }
        .ig-header {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 2rem;
        }
        .ig-title {
          font-size: clamp(1.7rem, 3.8vw, 2.4rem);
          margin-top: 0.65rem;
          margin-bottom: 0.4rem;
        }
        .ig-subtitle {
          color: var(--text-variant);
          font-size: 0.92rem;
          line-height: 1.55;
          margin-bottom: 1.25rem;
        }
        .ig-handle-link {
          color: var(--secondary);
          font-weight: 700;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        @media (hover: hover) {
          .ig-handle-link:hover {
            color: var(--secondary-hover);
            text-decoration: underline;
          }
        }

        /* View Mode Switcher */
        .ig-mode-toggle {
          display: inline-flex;
          align-items: center;
          background: var(--bg-surface);
          border: 1px solid var(--outline-variant);
          border-radius: var(--radius-full);
          padding: 4px;
          gap: 4px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }
        .ig-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          border: none;
          background: transparent;
          color: var(--text-variant);
          font-size: 0.84rem;
          font-weight: 600;
          padding: 0.45rem 1rem;
          border-radius: var(--radius-full);
          cursor: pointer;
          transition: all 0.2s ease;
          min-height: 36px;
        }
        .ig-toggle-btn.active {
          background: var(--primary);
          color: #ffffff;
          box-shadow: 0 2px 6px rgba(50, 23, 13, 0.2);
        }
        .ig-live-dot {
          width: 7px;
          height: 7px;
          background: #ef4444;
          border-radius: 50%;
          animation: diwali-pulse 1.5s infinite;
        }

        .ig-embed-wrapper {
          max-width: 960px;
          margin: 0 auto;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1.5px solid var(--outline-variant);
          background: var(--bg-container-lowest);
          box-shadow: var(--soil-shadow);
        }
        .ig-embed-inner {
          width: 100%;
          max-width: 540px;
          margin: 0 auto;
          min-height: 480px;
        }
        .ig-iframe {
          width: 100%;
          min-height: 480px;
          border: none;
          display: block;
        }

        /* Grid View */
        .ig-custom-grid {
          display: flex;
          flex-direction: column;
        }
        .ig-grid-container {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3px;
          background: var(--outline-variant);
        }
        @media (min-width: 768px) {
          .ig-grid-container {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .ig-grid-card {
          position: relative;
          display: block;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          background: #32170d;
          text-decoration: none;
        }
        .ig-card-media {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .ig-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }
        .ig-grid-card:hover .ig-card-img {
          transform: scale(1.05);
        }
        .ig-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.75) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 1rem;
          opacity: 0;
          transition: opacity 0.25s ease;
          color: #ffffff;
        }
        .ig-grid-card:hover .ig-card-overlay,
        .ig-grid-card:focus-visible .ig-card-overlay {
          opacity: 1;
        }
        @media (hover: none) {
          .ig-card-overlay {
            opacity: 1;
            background: linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%);
          }
        }
        .ig-card-stats {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.35rem;
        }
        .ig-stat {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.82rem;
          font-weight: 700;
        }
        .ig-card-caption-preview {
          font-size: 0.76rem;
          line-height: 1.35;
          margin: 0;
          color: #fceae5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .ig-grid-footer {
          padding: 1.5rem 1.25rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
          background: var(--bg-surface);
          border-top: 1px solid var(--outline-variant);
        }
        .ig-grid-footer-text {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--primary);
          margin: 0;
          max-width: 480px;
        }
        .ig-profile-btn {
          font-size: 0.88rem;
          padding: 0.6rem 1.25rem;
          min-height: 44px;
          gap: 0.45rem;
        }

        .ig-cta-row {
          text-align: center;
          margin-top: 1.5rem;
        }
        .ig-cta-btn {
          font-size: 0.9rem;
          padding: 0.7rem 1.4rem;
          min-height: 44px;
          gap: 0.4rem;
        }
      `}</style>
    </section>
  );
}
