import React, { useState, useEffect } from 'react';
import { brand, waLink } from '../config/site';
import { ArrowRight, ShieldCheck, Sparkles, Coffee } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, arrived: false });
  const [carouselIndex, setCarouselIndex] = useState(0);

  const HERO_ROTATING_MESSAGES = [
    {
      emoji: '🎄',
      text: 'Year-End Sale LIVE!',
      cta: 'Order Now',
      href: waLink(`Hi ${brand.shortName} team, I would like to order from the Year-End Sale!`),
      external: true,
    },
    {
      emoji: '☕',
      text: 'Cozy Chukku Coffee Recipe',
      cta: 'Read',
      href: '/chukku-karupatti-coffee/',
      external: false,
    },
    {
      emoji: '🎁',
      text: 'Christmas & NYE Sweets',
      cta: 'Gift Now',
      href: '#festive-sweets',
      external: false,
    },
    {
      emoji: '🎆',
      text: 'Welcome 2027 Batches',
      cta: 'Book Now',
      href: waLink(`Hi ${brand.shortName} team, I want to book a Year-End festive batch before 2027!`),
      external: true,
    },
  ];

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % HERO_ROTATING_MESSAGES.length);
    }, 3400);
    return () => clearInterval(msgTimer);
  }, [HERO_ROTATING_MESSAGES.length]);

  useEffect(() => {
    // True live countdown to New Year 2027 (Jan 1, 2027 00:00:00 local time)
    const target = new Date(2027, 0, 1, 0, 0, 0);

    const updateTimer = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds, arrived: false });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeMsg = HERO_ROTATING_MESSAGES[carouselIndex];

  return (
    <section className="hero-section">
      {/* Subtle Transparent Palm Groves Watermark Backdrop */}
      <div className="hero-backdrop" aria-hidden="true">
        <img
          src="/images/palm-illustration.webp"
          alt=""
          className="hero-backdrop-img"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Subtle Floating Seasonal & Cozy December Accents */}
      <div className="hero-festive-decor" aria-hidden="true">
        <span className="festive-sparkle sparkle-1">✨</span>
        <span className="festive-sparkle sparkle-2">❄️</span>
        <span className="festive-sparkle sparkle-3">☕</span>
        <span className="festive-sparkle sparkle-4">🎄</span>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* Seasonal Announcement Carousel Ribbon */}
          <div className="hero-top-badge-wrap">
            <a
              href={activeMsg.href}
              target={activeMsg.external ? '_blank' : undefined}
              rel={activeMsg.external ? 'noopener noreferrer' : undefined}
              className="hero-word-carousel-ribbon"
              title="Tap to explore Year-End specials"
            >
              <span className="hero-ribbon-diya" aria-hidden="true">{activeMsg.emoji}</span>
              <span className="hero-ribbon-track" key={carouselIndex}>
                <span className="hero-ribbon-text">{activeMsg.text}</span>
              </span>
              <span className="hero-ribbon-action">
                <span>{activeMsg.cta}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </span>
              <span className="hero-ribbon-sparkle" aria-hidden="true">✨</span>
            </a>
          </div>

          <h1 className="hero-headline">
            Traditional Palm Jaggery &amp; Year-End Festive Delicacies
          </h1>

          <div className="hero-tamil" lang="ta">
            உண்மையான பனை கருப்பட்டி &amp; குளிர்கால பாரம்பரிய சுவைகள்
          </div>

          <p className="hero-desc">
            Zero chemical bleaching, zero preservatives. Warm chilly December mornings with dry-ginger Chukku Karupatti coffee, and celebrate Christmas &amp; New Year 2027 with handcrafted Athirasam and Munthiri Kothu.
          </p>

          {/* Real Countdown to New Year 2027 */}
          <div className="hero-diwali-timer-card">
            <div className="hero-timer-header">
              <div className="hero-timer-title-group">
                <span className="hero-diya-glow" aria-hidden="true">🎆</span>
                <span className="hero-timer-title">
                  {timeLeft.arrived ? 'Welcome 2027! Fresh Batches' : 'New Year 2027 Countdown'}
                </span>
              </div>
              <span className="hero-timer-stock-tag glowing-percent">Year-End LIVE ✨</span>
            </div>

            <div className="hero-timer-grid" role="timer" aria-label="Countdown to New Year 2027">
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="hero-timer-lbl">Days</span>
              </div>
              <span className="hero-timer-colon" aria-hidden="true">:</span>
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="hero-timer-lbl">Hours</span>
              </div>
              <span className="hero-timer-colon" aria-hidden="true">:</span>
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="hero-timer-lbl">Mins</span>
              </div>
              <span className="hero-timer-colon" aria-hidden="true">:</span>
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="hero-timer-lbl">Secs</span>
              </div>
            </div>

            <div className="hero-timer-progress glowing-progress">
              <div className="hero-timer-progress-bar" style={{ width: '78%' }}>
                <span className="progress-shimmer" aria-hidden="true"></span>
                <span className="progress-sparkle" aria-hidden="true">✨</span>
              </div>
            </div>
            <p className="hero-timer-note">
              Enjoy the final month of the year. Fresh winter &amp; Christmas gift batches shipping across India before New Year 2027.
            </p>
          </div>

          {/* CTAs */}
          <div className="hero-actions">
            <a
              href={waLink(`Hi ${brand.shortName} team, I would like to order from the Year-End Sale (Karupatti & Festive Sweets)`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp hero-btn hero-btn-primary"
            >
              <WhatsAppIcon size={20} color="#ffffff" />
              <span>Order on WhatsApp Now</span>
            </a>
            <a href="#festive-sweets" className="btn btn-outline hero-btn hero-btn-secondary">
              <span>Explore Festive Sweets</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <a href="/chukku-karupatti-coffee/" className="hero-winter-recipe-pill">
            <Coffee size={15} aria-hidden="true" />
            <span>Winter Read: Cozy Chukku Karupatti Coffee Recipe</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>

          {/* Trust Strip */}
          <div className="hero-trust-strip">
            <div className="hero-trust-item">
              <ShieldCheck size={18} color="var(--secondary)" aria-hidden="true" />
              <span>100% Pure &amp; Unbleached</span>
            </div>
            <div className="hero-trust-item">
              <Sparkles size={18} color="var(--accent-orange)" aria-hidden="true" />
              <span>Wood-Fired Small Batches</span>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-emoji" aria-hidden="true">📦</span>
              <span>Christmas &amp; NYE Delivery Across India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
