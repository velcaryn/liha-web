import React, { useRef, useState } from 'react';
import { contact } from '../config/site';
import InstagramIcon from './InstagramIcon';
import SkeletonImage from './SkeletonImage';

const INSTAGRAM_HANDLE = contact.instagramHandle;
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

// Curated photos from the groves and the kitchen, distinct from the gallery
// rail. They link to the profile, not to individual posts, so they carry no
// like or comment counts: a typed-in number would not match anything there.
const INSTA_PHOTOS = [
  {
    src: '/images/instagram/insta-1-hearth.webp',
    alt: 'Traditional South Indian artisan preparing pure unrefined jaggery over a firewood hearth',
    caption: 'Wood-fired clay hearth boiling pure traditional jaggery the timeless way',
  },
  {
    src: '/images/instagram/insta-2-palm-dawn.webp',
    alt: 'Palmyra palm tree climber collecting dawn-fresh Padaneer nectar in rural groves',
    caption: 'Tapping fresh Palmyra palm nectar at sunrise high above the groves',
  },
  {
    src: '/images/instagram/insta-3-karupatti-blocks.webp',
    alt: 'Authentic dark brown Palmyra palm jaggery blocks on fresh banana leaf',
    caption: 'Unbleached, chemical-free dark Karupatti straight from the earthen moulds',
  },
  {
    src: '/images/instagram/insta-4-diwali-sweets.webp',
    alt: 'Handcrafted Tamil festive sweets Athirasam and Munthiri Kothu served for year-end celebrations',
    caption: 'Year-End Festive Sweets: pure traditional jaggery Athirasam & Kanyakumari Munthiri Kothu',
  },
];

const VIEWS = [
  ['grid', 'Farm & Kitchen Gallery'],
  ['live', 'Live Profile Feed'],
];

export default function InstagramFeed() {
  // Default to the curated gallery so Instagram visitors never hit a blank
  // logged-out cross-origin embed box. Visitors can still load the live
  // profile iframe on tap if their browser allows it.
  const [mode, setMode] = useState('grid');
  const tabs = useRef([]);

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (VIEWS.findIndex(([key]) => key === mode) + step + VIEWS.length) % VIEWS.length;
    setMode(VIEWS[next][0]);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section insta">
      <div className="wrap">
        <div className="insta__top">
          <div className="head">
            <h2>Fresh from Our Groves &amp; Kitchen</h2>
            <p>
              Follow <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@{INSTAGRAM_HANDLE}</a> on Instagram for live firewood boils, dawn palm harvests, and festive preparations.
            </p>
          </div>

          <div className="tabs" role="tablist" aria-label="Instagram feed view selector" onKeyDown={onKeyDown}>
            {VIEWS.map(([key, label], i) => (
              <button
                key={key}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`insta-tab-${key}`}
                aria-selected={mode === key}
                aria-controls="insta-panel"
                tabIndex={mode === key ? 0 : -1}
                className={mode === key ? 'is-active' : undefined}
                onClick={() => setMode(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div id="insta-panel" role="tabpanel" aria-labelledby={`insta-tab-${mode}`}>
          {mode === 'live' ? (
            <iframe
              src={`https://www.instagram.com/${INSTAGRAM_HANDLE}/embed`}
              className="insta__frame"
              title="Liha's Karupatti Instagram Feed"
              allow="encrypted-media"
              onError={() => setMode('grid')}
            />
          ) : (
            <ul className="insta__photos">
              {INSTA_PHOTOS.map((photo) => (
                <li key={photo.src}>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                    <SkeletonImage src={photo.src} alt={photo.alt} width={800} height={800} loading="lazy" decoding="async" />
                    <span>{photo.caption}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="insta__follow">
          <p>Daily behind-the-scenes stories, customer reviews and dispatch updates</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn--line">
            <InstagramIcon />
            <span>Follow @{INSTAGRAM_HANDLE}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
